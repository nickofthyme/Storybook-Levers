import type { ProjectAnnotations, Renderer } from 'storybook/internal/types';

import { KEY } from './constants';
import { withLevers } from './lib/preview/decorator';
import type { LeversParameters } from './types';

const preview: ProjectAnnotations<Renderer> = {
  decorators: [withLevers],
  parameters: {
    [KEY]: {
      syncToUrl: false,
      clearParamsBetweenStories: true,
    } satisfies LeversParameters,
  },
};

export default preview;
