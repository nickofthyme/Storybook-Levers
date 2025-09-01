import { useEffect } from 'react';
import type { InputType } from 'storybook/internal/types';

import { Events } from '../../../constants';
import { channelEmit } from '../emit';
import { useLevers } from '../state';

export const boolean = (name: string, value: boolean, groupId?: string): boolean => {
  const levers = useLevers();

  useEffect(() => {
    const options: InputType = {
      name,
      control: {
        type: 'boolean',

      },
      table: {
        subcategory: groupId,
      },
      type: { name: 'boolean' },
    };
    channelEmit(Events.Set, name, value, options);
  }, []);

  return levers.state.levers[name] as boolean;
};
