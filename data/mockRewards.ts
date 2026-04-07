export type RewardTier = 'small' | 'medium' | 'big';
export type RewardColor = 'surface' | 'clay' | 'sage' | 'butter' | 'ink';

export interface Reward {
  id: string;
  name: string;
  note?: string;
  tier: RewardTier;
  cost: number;
  progress: number;
  color: RewardColor;
}

export const tierCost: Record<RewardTier, number> = {
  small: 5,
  medium: 15,
  big: 40,
};

export const nextUp: Reward = {
  id: 'r1',
  name: 'Coffee from the good place down the street.',
  note: 'the oat latte, not the drip',
  tier: 'small',
  cost: 5,
  progress: 4,
  color: 'clay',
};

export const smallRewards: Reward[] = [
  {
    id: 's1',
    name: 'Coffee from the good place',
    note: 'the oat latte, not the drip',
    tier: 'small',
    cost: 5,
    progress: 4,
    color: 'surface',
  },
  {
    id: 's2',
    name: 'One episode, guilt-free',
    note: 'phone down, feet up',
    tier: 'small',
    cost: 5,
    progress: 0,
    color: 'surface',
  },
  {
    id: 's3',
    name: 'A long walk with nothing in the ears',
    note: 'no podcast, no playlist',
    tier: 'small',
    cost: 5,
    progress: 0,
    color: 'surface',
  },
];

export const mediumRewards: Reward[] = [
  {
    id: 'm1',
    name: 'Takeout from Ishin',
    note: 'the ramen, obviously',
    tier: 'medium',
    cost: 15,
    progress: 9,
    color: 'sage',
  },
  {
    id: 'm2',
    name: "That record I've been eyeing",
    note: 'the 180g pressing',
    tier: 'medium',
    cost: 15,
    progress: 2,
    color: 'surface',
  },
];

export const bigReward: Reward = {
  id: 'b1',
  name: 'Weekend trip to the coast.',
  note: "no rush · it'll come when it comes",
  tier: 'big',
  cost: 40,
  progress: 11,
  color: 'ink',
};
