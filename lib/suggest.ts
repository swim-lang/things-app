import type { Task, Context, Energy, Time } from '../data/types';
import type { Suggestion } from '../data/types';
import type { CheckIn } from './store';

// Maps the Today "Where" chip to the task contexts it should match.
// Phone tasks are context-agnostic — they match every location.
const WHERE_MAP: Record<CheckIn['where'], Context[]> = {
  home: ['home', 'phone'],
  desk: ['desk', 'phone'],
  out: ['out', 'phone'],
};

const ENERGY_ORDER: Record<Energy, number> = { low: 0, med: 1, high: 2 };
const TIME_ORDER: Record<Time, number> = { '5': 0, '15': 1, '30+': 2 };

/**
 * Score a task against the current check-in.
 * Lower score = better match.
 * Hard mismatch on context excludes the task entirely (returns -1).
 */
function score(task: Task, checkIn: CheckIn): number {
  const allowedContexts = WHERE_MAP[checkIn.where];
  if (!allowedContexts.includes(task.context)) return -1;

  // Energy: prefer tasks at-or-below user's current level
  const userEnergy = ENERGY_ORDER[checkIn.energy];
  const taskEnergy = ENERGY_ORDER[task.energy];
  const energyDelta = taskEnergy - userEnergy; // negative or zero = easy match
  const energyScore = energyDelta > 0 ? energyDelta * 10 : 0;

  // Time: prefer tasks at-or-below user's available time
  const userTime = TIME_ORDER[checkIn.time];
  const taskTime = TIME_ORDER[task.time];
  const timeDelta = taskTime - userTime;
  const timeScore = timeDelta > 0 ? timeDelta * 10 : 0;

  // Gentle preference for dread tasks — they need a nudge
  const dreadBonus = task.dread ? -2 : 0;

  return energyScore + timeScore + dreadBonus;
}

function reasonFor(task: Task, checkIn: CheckIn): string {
  if (task.dread) return "You've been avoiding this one. Small window today.";
  if (task.time === '5') return 'Five minutes. Easy finish line.';
  if (task.energy === 'low' && checkIn.energy === 'low')
    return 'Low effort. Matches where you are right now.';
  if (task.context === 'phone') return 'Can be done anywhere. Just a phone in hand.';
  if (task.context === 'home' && checkIn.where === 'home')
    return "You're already home. One physical move.";
  if (task.context === 'desk' && checkIn.where === 'desk')
    return "You're at the desk. Quick to knock out.";
  if (task.context === 'out' && checkIn.where === 'out')
    return "You're already out. Wrap it into the trip.";
  return 'Good fit for right now.';
}

/**
 * Returns up to 3 suggestions for the current check-in state,
 * ranked by match quality. Falls back to closest matches if none are perfect.
 */
export function suggestFor(tasks: Task[], checkIn: CheckIn): Suggestion[] {
  const scored = tasks
    .map((task) => ({ task, score: score(task, checkIn) }))
    .filter((s) => s.score >= 0)
    .sort((a, b) => a.score - b.score);

  // If nothing matches the context at all, show anything at lowest energy
  const pool =
    scored.length > 0
      ? scored
      : tasks
          .map((task) => ({ task, score: ENERGY_ORDER[task.energy] * 10 }))
          .sort((a, b) => a.score - b.score);

  return pool.slice(0, 5).map((s, i) => ({
    ...s.task,
    rank: (i + 1) as 1 | 2 | 3,
    reason: reasonFor(s.task, checkIn),
  }));
}
