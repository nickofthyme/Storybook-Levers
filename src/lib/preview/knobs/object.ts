import { useEffect } from 'react';
import type { InputType } from 'storybook/internal/types';

import { Events } from '../../../constants';
import { channelEmit } from '../emit';
import { useLevers } from '../state';

export const object = <T>(name: string, value: T, groupId?: string): T => {
  const levers = useLevers();

  useEffect(() => {
    const options: InputType = {
      name,
      control: {
        type: 'object',
      },
      table: {
        subcategory: groupId,
        type: {
          summary: 'object',
        },
      },
    };
    channelEmit(Events.Set, name, value, options);
  }, []);

  return levers.state.levers[name] as T;
};
