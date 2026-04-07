import type { Task } from './types';

export interface LibraryGroup {
  key: 'caught' | 'home' | 'someday';
  title: string;
  subtitle: string;
  count: number;
  variant: 'caught' | 'neutral' | 'dark';
  tasks: Task[];
}

// Demo library with varied contexts so filter chips produce meaningful results.
// Counts per context: home 8, phone 5, out 4, desk 4
export const libraryGroups: LibraryGroup[] = [
  {
    key: 'caught',
    title: 'Just caught',
    subtitle: '9:41 am',
    count: 4,
    variant: 'caught',
    tasks: [
      {
        id: 'c1',
        name: 'Sort the mail pile on the counter',
        context: 'home',
        time: '15',
        energy: 'low',
        window: 'morning',
      },
      {
        id: 'c2',
        name: 'Text Mara back about Saturday',
        context: 'phone',
        time: '5',
        energy: 'low',
        window: 'anytime',
      },
      {
        id: 'c3',
        name: 'Water the plants by the window',
        context: 'home',
        time: '5',
        energy: 'low',
        window: 'anytime',
      },
      {
        id: 'c4',
        name: 'Call the vet next week',
        context: 'phone',
        time: '5',
        energy: 'med',
        window: 'morning',
      },
    ],
  },
  {
    key: 'home',
    title: 'Around the house',
    subtitle: 'mixed',
    count: 10,
    variant: 'neutral',
    tasks: [
      {
        id: 'h1',
        name: 'Change the sheets',
        context: 'home',
        time: '15',
        energy: 'med',
        window: 'anytime',
      },
      {
        id: 'h2',
        name: 'Return the library books',
        context: 'out',
        time: '30+',
        energy: 'med',
        window: 'afternoon',
        dread: true,
      },
      {
        id: 'h3',
        name: 'Wipe down the bathroom counter',
        context: 'home',
        time: '5',
        energy: 'low',
        window: 'anytime',
      },
      {
        id: 'h4',
        name: 'Unpack the box by the door',
        context: 'home',
        time: '5',
        energy: 'low',
        window: 'anytime',
      },
      {
        id: 'h5',
        name: 'Reply to Dad about the weekend',
        context: 'phone',
        time: '5',
        energy: 'med',
        window: 'anytime',
        dread: true,
      },
      {
        id: 'h6',
        name: 'Drop off dry cleaning',
        context: 'out',
        time: '15',
        energy: 'low',
        window: 'afternoon',
      },
      {
        id: 'h7',
        name: 'Reschedule the dentist',
        context: 'phone',
        time: '5',
        energy: 'med',
        window: 'morning',
      },
      {
        id: 'h8',
        name: 'File the insurance form',
        context: 'desk',
        time: '15',
        energy: 'med',
        window: 'anytime',
        dread: true,
      },
      {
        id: 'h9',
        name: 'Pick up groceries',
        context: 'out',
        time: '30+',
        energy: 'med',
        window: 'evening',
      },
      {
        id: 'h10',
        name: 'Respond to landlord email',
        context: 'desk',
        time: '5',
        energy: 'low',
        window: 'anytime',
      },
    ],
  },
  {
    key: 'someday',
    title: 'Someday, maybe',
    subtitle: 'no pressure',
    count: 6,
    variant: 'dark',
    tasks: [
      {
        id: 's1',
        name: 'Finally clean out the garage',
        context: 'home',
        time: '30+',
        energy: 'high',
        window: 'anytime',
      },
      {
        id: 's2',
        name: 'Learn that pasta recipe from Nonna',
        context: 'home',
        time: '30+',
        energy: 'med',
        window: 'anytime',
      },
      {
        id: 's3',
        name: "Write that letter to Dad",
        context: 'desk',
        time: '30+',
        energy: 'high',
        window: 'anytime',
      },
      {
        id: 's4',
        name: 'Catch up on old voicemails',
        context: 'phone',
        time: '15',
        energy: 'med',
        window: 'anytime',
      },
      {
        id: 's5',
        name: 'Update the resume',
        context: 'desk',
        time: '30+',
        energy: 'high',
        window: 'evening',
      },
      {
        id: 's6',
        name: 'Return that sweater',
        context: 'out',
        time: '15',
        energy: 'low',
        window: 'afternoon',
      },
    ],
  },
];
