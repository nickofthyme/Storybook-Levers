import { useEffect } from 'react';
import type { InputType } from 'storybook/internal/types';

import { Events } from '../../../constants';
import { channelEmit } from '../emit';
import { useLevers } from '../state';
import type { ArrayTypeKnobValue } from './types';

/**
 * Array knob
 *
 * @note `separator` is ignored as the `ArgsTable` does not use a simple string to form array.
 */
export const array = (name: string, value: ArrayTypeKnobValue, separator?: string, groupId?: string): string[] => {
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
          summary: 'array',
        },
      },
    };
    channelEmit(Events.Set, name, value, options);
  }, []);

  return levers.state.levers[name] as string[];
};
