/* eslint-disable @stylistic/jsx-one-expression-per-line */

import type { Meta, StoryObj } from '@storybook/react';
import React, { useEffect, useState } from 'react';
import { addons, useArgs, useChannel, useGlobals, useStoryContext } from 'storybook/preview-api';

import { array, boolean, button, color, date, files, knob, object, optionsKnob, radios, select } from '../lib/preview';

// import { useStorybookState } from 'storybook/manager-api';

import { number } from '../lib/preview/knobs/number';
import { text } from '../lib/preview/knobs/text';
import { useLevers } from '../lib/preview/state';
// import { text, select, boolean, resetKnobs } from '../custom-knobs/knobs';

const meta: Meta = {
  title: 'Levers',
  // decorators: [
  //   (Story) => {
  //     resetKnobs(); // Clear knobs for this story
  //     return <Story />;
  //   },
  // ],
  parameters: {

  },
  args: {
    // newControl: 'initial value',
    // label: 'Click Me',
    // variant: 'primary',
    // disabled: false,
  },
};

export default meta;

export const Default = ({ ...other }: any, context: any) => {
  // const textLever = knob('some text', { type: 'text', value: 'primary' });
  // const booleanLever = knob('some bool', { type: 'boolean', value: true });
  // const numberLever = knob('some number', { type: 'number', range: false, value: 10, min: 0, max: 100, step: 1 });
  // const arrayLever = knob('some array', { type: 'array', value: ['a', 'b', 'c'], separator: ',' });
  // const objectLever = knob('some object', { type: 'object', value: { a: 1, b: 2, c: 3 } });
  // const selectLever = knob('some select', { type: 'select', options: { A: 'a', B: 'b', C: 'c' }, value: 'a', selectV2: true });
  // const radiosLever = knob('some radios', { type: 'radios', options: { Test: 'test', test2: 'test2' }, value: 'test' });
  // const dateLever = knob('some date', { type: 'date', value: new Date() });
  // const colorLever = knob('some color', { type: 'color', value: '#000000' });
  // const filesLever = knob('some files', { type: 'files', accept: 'image/*', value: [] });
  // const optionsLever = knob('some options', { type: 'options', options: { A: 'a', B: 'b', C: 'c' }, optionsObj: {}, value: 'a' });

  const textLever = text('some text', 'primary');
  const booleanLever = boolean('some bool', true);
  const numberLever = number('some number', 10, { min: 0, max: 100, step: 1 });
  const arrayLever = array('some array', ['a', 'b', 'c']);
  const objectLever = object('some object', { a: 1, b: 2, c: 3 });
  const selectLever = select('some select', { A: 'a', B: 'b', C: 'c' }, 'a');
  const radiosLever = radios('some radios', { Test: 'test', test2: 'test2' }, 'test');
  const dateLever = date('some date', new Date());
  const colorLever = color('some color', '#000000');
  const filesLever = files('some files', 'image/*');
  const optionsLever = optionsKnob('some options', { A: 'a', B: 'b', C: 'c' }, ['a']);

  button('Handle click', () => {
    console.log('button clicked');
  });

  return (
    <div style={{ padding: '1rem' }}>
      {/* <button onClick={handleClick}>Click me</button><br />
      <span><b>label:</b> {JSON.stringify(label)}</span><br /> */}
      <span><b>textLever:</b> {JSON.stringify(textLever)}</span><br />
      <span><b>booleanLever:</b> {JSON.stringify(booleanLever)}</span><br />
      <span><b>numberLever:</b> {JSON.stringify(numberLever)}</span><br />
      <span><b>arrayLever:</b> {JSON.stringify(arrayLever)}</span><br />
      <span><b>objectLever:</b> {JSON.stringify(objectLever)}</span><br />
      <span><b>selectLever:</b> {JSON.stringify(selectLever)}</span><br />
      <span><b>radiosLever:</b> {JSON.stringify(radiosLever)}</span><br />
      <span><b>dateLever:</b> {JSON.stringify(dateLever)}</span><br />
      <span><b>colorLever:</b> {JSON.stringify(colorLever)}</span><br />
      <span><b>filesLever:</b> {JSON.stringify(filesLever)}</span><br />
      <span><b>optionsLever:</b> {JSON.stringify(optionsLever)}</span><br />
    </div>
  );
};

export const Default2 = ({ ...other }: any, context: any) => {
  const textLever = text('some text', 'not primary');
  const booleanLever = boolean('some bool', true);
  const numberLever = number('some number', 10, { min: 0, max: 100, step: 1 });
  const arrayLever = array('some array', ['a', 'b', 'c']);
  const objectLever = object('some object', { a: 1, b: 2, c: 3 });
  const selectLever = select('some select', { A: 'a', B: 'b', C: 'c' }, 'a');
  const radiosLever = radios('some radios', { Test: 'test', test2: 'test2' }, 'test');
  const dateLever = date('some date', new Date());
  const colorLever = color('some color', '#000000');
  const filesLever = files('some files', 'image/*');
  const optionsLever = optionsKnob('some options', { A: 'a', B: 'b', C: 'c' }, ['a'], { display: 'multi-select' });

  button('Handle click', () => {
    console.log('button clicked');
  });

  return (
    <div style={{ padding: '1rem' }}>
      {/* <button onClick={handleClick}>Click me</button><br />
      <span><b>label:</b> {JSON.stringify(label)}</span><br /> */}
      <span><b>textLever:</b> {JSON.stringify(textLever)}</span><br />
      <span><b>booleanLever:</b> {JSON.stringify(booleanLever)}</span><br />
      <span><b>numberLever:</b> {JSON.stringify(numberLever)}</span><br />
      <span><b>arrayLever:</b> {JSON.stringify(arrayLever)}</span><br />
      <span><b>objectLever:</b> {JSON.stringify(objectLever)}</span><br />
      <span><b>selectLever:</b> {JSON.stringify(selectLever)}</span><br />
      <span><b>radiosLever:</b> {JSON.stringify(radiosLever)}</span><br />
      <span><b>dateLever:</b> {JSON.stringify(dateLever)}</span><br />
      <span><b>colorLever:</b> {JSON.stringify(colorLever)}</span><br />
      <span><b>filesLever:</b> {JSON.stringify(filesLever)}</span><br />
      <span><b>optionsLever:</b> {JSON.stringify(optionsLever)}</span><br />
    </div>
  );
};
