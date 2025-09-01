import type { InputType } from 'storybook/internal/csf';

import type { Events } from '../constants';

export type LeverKey = string;

export type LeversState = Record<LeverKey, unknown>;
export interface LeverConfig {
  key: LeverKey;
  value: unknown;
  options: InputType;
}

export type SetLeverEventHandler = (key: LeverKey, value: unknown, options: InputType) => void;
export type UpdateLeverValueEventHandler = (key: LeverKey, value: unknown) => void;
export type SyncLeversEventHandler = (state: LeversState) => void;
export type CallLeverEventHandler = (key: LeverKey) => void;

export interface EventHandlerMap {
  [Events.Set]: SetLeverEventHandler;
  [Events.UpdateValue]: UpdateLeverValueEventHandler;
  [Events.Sync]: SyncLeversEventHandler;
  [Events.Call]: CallLeverEventHandler;
}

export type EventTypes = typeof Events[keyof typeof Events];
export type EventHandler<T extends EventTypes> = EventHandlerMap[T];

export type EmitFunction = <T extends EventTypes>(
  event: T,
  ...args: Parameters<EventHandler<T>>
) => void;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type GenericEventHandler = (...args: any[]) => void;
export interface GenericEventHandlerMap extends Partial<EventHandlerMap> {
  [event: string]: GenericEventHandler | undefined;
}
