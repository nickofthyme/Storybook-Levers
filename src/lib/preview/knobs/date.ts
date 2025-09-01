import { useEffect } from 'react';
import type { InputType } from 'storybook/internal/types';

import { Events } from '../../../constants';
import { channelEmit } from '../emit';
import { useLevers } from '../state';

export const date = (name: string, value?: Date, groupId?: string): number => {
  const levers = useLevers();

  useEffect(() => {
    const options: InputType = {
      name,
      control: {
        type: 'date',
      },
      table: {
        subcategory: groupId,
        type: {
          summary: 'number',
        },
      },
    };
    channelEmit(Events.Set, name, value, options);
  }, []);

  return (levers.state.levers[name] as Date)?.valueOf();
};
