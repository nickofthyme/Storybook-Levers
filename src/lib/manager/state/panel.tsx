import React, { createContext, type PropsWithChildren, useCallback, useContext, useEffect, useMemo, useReducer, useRef } from 'react';
import events from 'storybook/internal/core-events';
import { addons, type API } from 'storybook/internal/manager-api';
import type { InputType } from 'storybook/internal/types';

import { Events } from '../../../constants';
import type { LeverConfig, LeverKey, LeversState, SetLeverEventHandler } from '../../types';
import { shallowDiff } from '../utils/helpers';
import { buildKnobParamsFromLevers, getKnobsFromParams, type KnobsFromUrl } from '../utils/knobs_url';
import { parseKnobsFromConfigs } from '../utils/parse';
import { useLeversParameters } from '../utils/use_parameters';

enum ActionTypes {
  Sync = 'SYNC',
  Clear = 'CLEAR',
  SetLever = 'SET_LEVER',
  SetFromUrl = 'SET__FROM_URL',
  ResetLevers = 'RESET_LEVERS',
  UpdateLeverValue = 'UPDATE_LEVER_VALUE',
  UpdateLeverValues = 'UPDATE_LEVER_VALUES',
}

interface SyncAction {
  type: ActionTypes.Sync;
}

interface ClearAction {
  type: ActionTypes.Clear;
}

interface SetLeverAction {
  type: ActionTypes.SetLever;
  payload: LeverConfig;
}

interface UpdateLeverValueAction {
  type: ActionTypes.UpdateLeverValue;
  payload: {
    key: LeverKey;
    value: unknown;
  };
}

interface UpdateLeverValuesAction {
  type: ActionTypes.UpdateLeverValues;
  payload: LeversState;
}

interface ResetLeversAction {
  type: ActionTypes.ResetLevers;
}

type Actions = SyncAction | ClearAction | SetLeverAction | ResetLeversAction | UpdateLeverValueAction | UpdateLeverValuesAction;

interface LeversPanelState {
  levers: Record<LeverKey, LeverConfig>;
  buttons: Record<LeverKey, true>;
  current: LeversState;
  initial: LeversState;
  synced: boolean;
}

const initialState: LeversPanelState = {
  levers: {},
  buttons: {},
  current: {},
  initial: {},
  synced: true,
};

const leversReducer = (state: LeversPanelState, action: Actions): LeversPanelState => {
  switch (action.type) {
    case ActionTypes.SetLever:
      if (state.levers[action.payload.key]) {
        return {
          ...state,
          synced: false,
        };
      }

      if ((action.payload.options?.control as any).button) {
        return {
          ...state,
          synced: false,
          levers: {
            ...state.levers,
            [action.payload.key]: {
              ...(state.levers[action.payload.key] ?? {}),
              ...action.payload,
            },
          },
          buttons: {
            ...state.buttons,
            [action.payload.key]: true,
          },
        };
      }

      return {
        ...state,
        synced: false,
        levers: {
          ...state.levers,
          [action.payload.key]: {
            ...(state.levers[action.payload.key] ?? {}),
            ...action.payload,
          },
        },
        current: {
          ...state.current,
          [action.payload.key]: action.payload.value,
        },
        initial: {
          ...state.initial,
          [action.payload.key]: action.payload.value,
        },
      } satisfies LeversPanelState;

    case ActionTypes.UpdateLeverValue:
      return {
        ...state,
        synced: false,
        current: {
          ...state.current,
          [action.payload.key]: action.payload.value,
        },
      } satisfies LeversPanelState;

    case ActionTypes.UpdateLeverValues:
      return {
        ...state,
        synced: false,
        current: {
          ...state.current,
          ...action.payload,
        },
      } satisfies LeversPanelState;

    case ActionTypes.ResetLevers:
      return {
        ...state,
        synced: false,
        current: { ...state.initial },
      } satisfies LeversPanelState;

    case ActionTypes.Sync:
      return {
        ...state,
        synced: true,
      } satisfies LeversPanelState;

    case ActionTypes.Clear:
      return initialState;

    default:
      return state;
  }
};

interface LeversPanelContext {
  state: LeversPanelState;
  updateLevers: (newLevers: LeversState) => void;
  resetLevers: () => void;
}

const LeversPanelContext = createContext<LeversPanelContext>({
  state: initialState,
  updateLevers: () => {},
  resetLevers: () => {},
});

export const LeversPanelProvider = ({ children, api }: PropsWithChildren<{ api: API }>) => {
  const [state, dispatch] = useReducer(leversReducer, initialState);
  const channel = useMemo(() => addons.getChannel(), []);
  const parameters = useLeversParameters();

  // This is needed as putting in the state does not properly trigger the update
  const urlKnobs = useRef<KnobsFromUrl | null>(null);

  const updateLevers = (newLevers: LeversState) => {
    dispatch({
      type: ActionTypes.UpdateLeverValues,
      payload: newLevers,
    });
  };

  const resetLevers = () => {
    dispatch({ type: ActionTypes.ResetLevers });
  };

  const setLever = useCallback((key: string, value: unknown, options: InputType) => {
    dispatch({
      type: ActionTypes.SetLever,
      payload: { key, value, options },
    });
  }, [dispatch]);

  useEffect(() => {
    const currentUrlParams = Object.entries(api.getUrlState().queryParams);
    const currentKnobs = getKnobsFromParams(currentUrlParams);

    urlKnobs.current = currentKnobs;
  }, [api]);

  useEffect(() => {
    if (!state.synced) {
      let initialKnobs: LeversState = {};

      if (urlKnobs.current) {
        initialKnobs = parseKnobsFromConfigs(urlKnobs.current, state.levers);
        urlKnobs.current = null;
        dispatch({
          type: ActionTypes.UpdateLeverValues,
          payload: initialKnobs,
        });
      }

      const current = {
        ...state.current,
        ...initialKnobs,
      };

      if (parameters.syncToUrl) {
        const diff = shallowDiff(state.initial, current);

        const currentKnobParams = Object.fromEntries(Object.keys(api.getUrlState().queryParams)
          .filter((k) => k.startsWith('knob-')).map((k) => [k, undefined]));
        const knobParams = buildKnobParamsFromLevers({
          ...diff.added,
          ...diff.changed,
        }, state.levers);

        api.applyQueryParams({
          ...currentKnobParams, // clear defaults in url
          ...knobParams,
        });
      }

      channel.emit(Events.Sync, current);
      dispatch({ type: ActionTypes.Sync });
    }
  }, [api, channel, parameters.syncToUrl, state]);

  useEffect(() => {
    channel.on(Events.Set, (((name, value, options) => {
      setLever(name, value, options);
    }) satisfies SetLeverEventHandler));

    channel.on(events.CURRENT_STORY_WAS_SET, () => {
      if (parameters.clearParamsBetweenStories) {
        const currentKnobParams = Object.fromEntries(Object.keys(api.getUrlState().queryParams)
          .filter((k) => k.startsWith('knob-')).map((k) => [k, undefined]));
        api.applyQueryParams(currentKnobParams);
      }
      dispatch({ type: ActionTypes.Clear });
    });
  }, [api, channel, parameters.clearParamsBetweenStories, setLever]);

  return (
    <LeversPanelContext.Provider value={{ state, updateLevers, resetLevers }}>
      { children }
    </LeversPanelContext.Provider>
  );
};

export const usePanelLevers = () => {
  const context = useContext(LeversPanelContext);

  if (!context) {
    throw new Error('useLevers must be used within an LeversProvider');
  }
  return context;
};
