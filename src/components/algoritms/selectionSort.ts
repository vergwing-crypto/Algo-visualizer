import type { SortingAlgorithm } from "../../types/sorting";
export const selectionSort: SortingAlgorithm = async (
  array,
  callbacks,
  speed,
) => {
  const arr = [...array];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (callbacks.shouldStop()) return { comparisons, swaps };
      callbacks.onCompare([minIdx, j]);
      comparisons++;
      await new Promise((r) => setTimeout(r, speed));
      if (arr[j] < arr[minIdx]) {
        minIdx = j;
      }
    }
    if (minIdx !== i) {
      const temp = arr[i];
      arr[i] = arr[minIdx];
      arr[minIdx] = temp;
      callbacks.onSwap([...arr]);
      swaps++;
      await new Promise((r) => setTimeout(r, speed));
    }
    callbacks.onSorted(i);
  }
  callbacks.onSorted(n - 1);
  return { comparisons, swaps };
};
