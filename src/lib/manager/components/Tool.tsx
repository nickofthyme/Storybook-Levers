import React, { memo, useCallback, useEffect } from 'react';
import { LightningIcon } from '@storybook/icons';
import { useAddonState, useChannel, useGlobals, useStorybookState, type API } from 'storybook/manager-api';
import { IconButton } from 'storybook/internal/components';

import { KEY, Events } from '../../../constants';
import type { GenericEventHandlerMap } from '../../types';
import type { LeversState } from '../state';
import events from 'storybook/internal/core-events';

interface ToolProps {
  state: LeversState;
}

const count = 0;

export const Tool = memo(({ state }: ToolProps) => {
  const [controlsState, setControlsState] = useAddonState('addon-controls');

  console.log(controlsState);

  const [globals, updateGlobals, storyGlobals] = useGlobals();

  useChannel({
    [Events.Set]: (key, value, groupId) => {
      console.log('SetKnob: ' + key + ':' + value);
      state.setValue(key, value, groupId);
    },
    // [Events.SyncKnobs]: () => {
    //   console.log('SyncKnobs');
    //   state.sync()
    // },
  } satisfies GenericEventHandlerMap);

  // state.init()

  // const isLocked = KEY in storyGlobals;
  // const isActive = !!globals[KEY];
  // return (
  //   <IconButton
  //     key={TOOL_ID}
  //     active={isActive}
  //     disabled={isLocked}
  //     title="Enable my addon"
  //     onClick={toggle}
  //   >
  //     <LightningIcon />
  //   </IconButton>
  // );

  return null;
});
