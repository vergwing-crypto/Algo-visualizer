import type { SortingAlgorithm } from "../../types/sorting";
export const bubbleSort: SortingAlgorithm = async (array, callbacks, speed) => {
  const arr = [...array];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (callbacks.shouldStop()) return { comparisons, swaps };
      callbacks.onCompare([j, j + 1]);
      comparisons++;
      await new Promise((r) => setTimeout(r, speed));
      if (arr[j] > arr[j + 1]) {
        const temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
        callbacks.onSwap([...arr]);
        swaps++;
        await new Promise((r) => setTimeout(r, speed));
      }
    }
    callbacks.onSorted(n - i - 1);
  }
  callbacks.onSorted(0);
  return { comparisons, swaps };
};
