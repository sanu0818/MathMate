// Holds the most recent solution in memory so the Solution screen can show it
// (too large to pass through route params). Saving it permanently is done in savedStore.
import type { MathSolution } from '@/types/solution';

export type LatestSolution = {
  id: string;
  solution: MathSolution;
  photo: { uri: string; width: number; height: number };
};

let latest: LatestSolution | null = null;

export function setLatestSolution(entry: LatestSolution) {
  latest = entry;
}

export function getLatestSolution() {
  return latest;
}
