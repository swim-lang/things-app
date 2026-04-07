export type Context = 'home' | 'desk' | 'phone' | 'out';
export type Energy = 'low' | 'med' | 'high';
export type Time = '5' | '15' | '30+';
export type Window = 'morning' | 'afternoon' | 'evening' | 'anytime';

export interface Task {
  id: string;
  name: string;
  context: Context;
  time: Time;
  energy: Energy;
  window: Window;
  dread?: boolean;
}

export interface Suggestion extends Task {
  reason: string;
  rank: 1 | 2 | 3;
}
