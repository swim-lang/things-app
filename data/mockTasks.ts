import type { Suggestion } from './types';

export const todaySuggestions: Suggestion[] = [
  {
    id: 't1',
    rank: 1,
    name: 'Sort the mail pile on the counter',
    context: 'home',
    time: '15',
    energy: 'low',
    window: 'morning',
    reason: "Low effort, you're home, and it's been bugging you for 6 days.",
  },
  {
    id: 't2',
    rank: 2,
    name: 'Water the two plants by the window',
    context: 'home',
    time: '5',
    energy: 'low',
    window: 'anytime',
    reason: 'Small, physical, easy to finish.',
  },
  {
    id: 't3',
    rank: 3,
    name: "Reply to Mara's text from Thursday",
    context: 'phone',
    time: '15',
    energy: 'low',
    window: 'anytime',
    reason: "You've opened it three times. One sentence is enough.",
  },
];

// Extra suggestions used when the user taps "Swap" on the featured card.
// Cycled in order, then wraps.
export const swapPool: Suggestion[] = [
  {
    id: 'sw1',
    rank: 1,
    name: 'Wipe down the bathroom counter',
    context: 'home',
    time: '5',
    energy: 'low',
    window: 'anytime',
    reason: "Three minutes. You won't even notice.",
  },
  {
    id: 'sw2',
    rank: 1,
    name: 'Unpack the box by the door',
    context: 'home',
    time: '10',
    energy: 'low',
    window: 'anytime',
    reason: "It's been sitting there for a week. Quick win.",
  },
  {
    id: 'sw3',
    rank: 1,
    name: 'Call the dentist back',
    context: 'phone',
    time: '5',
    energy: 'med',
    window: 'morning',
    reason: "One phone call. You've got this.",
  },
];
