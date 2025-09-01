import React from 'react';
import { makeDecorator } from 'storybook/preview-api';

import { LeversProvider } from './state';

export const withLevers = makeDecorator({
  name: 'withLevers',
  parameterName: 'levers',
  wrapper: (getStory, context) => {
    return (
      <LeversProvider>
        {getStory(context) as React.ReactNode}
      </LeversProvider>
    );
  },
});
