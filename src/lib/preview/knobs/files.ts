import { useEffect } from 'react';
import type { InputType } from 'storybook/internal/types';

import { Events } from '../../../constants';
import { channelEmit } from '../emit';
import { useLevers } from '../state';

export const files = (name: string, accept: string, value?: string[], groupId?: string): string[] => {
  const levers = useLevers();

  useEffect(() => {
    const options: InputType = {
      name,
      control: {
        type: 'file',
        accept,
      },
      table: {
        subcategory: groupId,
      },
    };
    channelEmit(Events.Set, name, value, options);
  }, []);

  return levers.state.levers[name] as string[];
};
