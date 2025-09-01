import { useCallback, useState } from 'react';
import { useStorybookApi, useStorybookState } from 'storybook/internal/manager-api';

export function useArgsHandler() {
  const state = useStorybookState();
  const api = useStorybookApi();
  const sData = api.getCurrentStoryData();

  const update = async (): Promise<void> => {
    if (sData.type === 'story' && sData.args && sData.argTypes) {
      const { args, argTypes, initialArgs } = sData;
      // console.log(sData);

      return api.updateStory(state.storyId, {
        args: {
          ...args,
          newControl: 'new value',
        },
        argTypes: {
          ...argTypes,
          newControl: { control: { type: 'text' }, name: 'newControl', type: { name: 'string' } },
        },
        initialArgs: {
          ...initialArgs,
          newControl: 'new value',
        },
      });
    }
  };

  const updateText = (key: string, value: string) => {
    if (sData.type === 'story' && sData.args && sData.argTypes) {
      const { args, argTypes, initialArgs } = sData;
      console.log('here');

      return api.updateStory(state.storyId, {
        args: {
          ...args,
          [key]: value,
        },
        argTypes: {
          ...argTypes,
          [key]: { control: { type: 'text' }, name: [key], type: { name: 'string' } },
        },
        initialArgs: {
          ...initialArgs,
          [key]: value,
        },
      });
    }
  };

  return {
    update,
    updateText,
  };
}
