import React, { createContext, useContext, useEffect, useMemo, useReducer, type PropsWithChildren } from 'react';
import { addons } from 'storybook/internal/preview-api';

import { Events } from '../../constants';
import type { LeverConfig, LeverKey, LeversState, SyncLeversEventHandler } from '../types';

enum ActionTypes {
  SetLever = 'SET_LEVER',
  SetLevers = 'SET_LEVERS',
  SetButton = 'SET_BUTTON',
}

interface SetLeverAction {
  type: ActionTypes.SetLever;
  payload: LeverConfig;
}

interface SetLeversAction {
  type: ActionTypes.SetLevers;
  payload: LeversState;
}

interface SetButtonAction {
  type: ActionTypes.SetButton;
  payload: { name: LeverKey; disabled?: boolean };
}

type Actions = SetLeverAction | SetLeversAction | SetButtonAction;

interface LeversPreviewState {
  levers: Record<LeverKey, unknown>;
  buttons: Record<string, boolean>;
}

const initialState: LeversPreviewState = {
  levers: {},
  buttons: {},
};

const leversReducer = (state: LeversPreviewState, action: Actions): LeversPreviewState => {
  switch (action.type) {
    case ActionTypes.SetLever:
      return {
        ...state,
        levers: {
          ...state.levers,
          [action.payload.key]: action.payload.value,
        },
      } satisfies LeversPreviewState;

    case ActionTypes.SetLevers:
      return {
        ...state,
        levers: action.payload,
      } satisfies LeversPreviewState;

    case ActionTypes.SetButton:
      return {
        ...state,
        buttons: {
          ...state.buttons,
          [action.payload.name]: !(action.payload.disabled ?? false),
        },
      } satisfies LeversPreviewState;

    default:
      return state;
  }
};

interface LeversPreviewContext {
  state: LeversPreviewState;
  setButton: (name: string, disabled?: boolean) => void;
}

const LeversContext = createContext<LeversPreviewContext>({
  state: initialState,
  setButton: () => {},
});

export const LeversProvider = ({ children }: PropsWithChildren) => {
  const [state, dispatch] = useReducer(leversReducer, initialState);

  const channel = useMemo(() => addons.getChannel(), []);

  const setButton = (name: string, disabled = false) => {
    dispatch({
      type: ActionTypes.SetButton,
      payload: { name, disabled },
    });
  };

  const setLevers = (levers: LeversState) => {
    dispatch({ type: ActionTypes.SetLevers, payload: levers });
  };

  useEffect(() => {
    channel.on(Events.Sync, ((newState) => {
      setLevers(newState);
    }) satisfies SyncLeversEventHandler);

    // channel.on(Events.UpdateValue, ((id, value) => {
    //   setLever(id, value);
    // }) satisfies UpdateLeverValueEventHandler);
  }, []);

  return (
    <LeversContext.Provider value={{ state, setButton }}>
      { children }
    </LeversContext.Provider>
  );
};

export const useLevers = () => {
  const context = useContext(LeversContext);

  if (!context) {
    throw new Error('useLevers must be used within an LeversProvider');
  }
  return context;
};
