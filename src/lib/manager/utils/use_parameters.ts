import { useParameter } from 'storybook/internal/manager-api';

import { KEY } from '../../../constants';
import type { LeversParameters } from '../../../types';

export function useLeversParameters(): LeversParameters {
  const parameters = useParameter<LeversParameters>(KEY, {});

  return {
    syncToUrl: true,
    clearParamsBetweenStories: true,
    ...parameters,
  };
}
