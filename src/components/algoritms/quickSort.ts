import type { SortingAlgorithm } from "../../types/sorting";
export const quickSort: SortingAlgorithm = async (array, callbacks, speed) => {
  const arr = [...array];
  let comparisons = 0;
  let swaps = 0;
  const partition = async (low: number, high: number): Promise<number> => {
    const pivot = arr[high];
    let i = low - 1;
    for (let j = low; j < high; j++) {
      if (callbacks.shouldStop()) return high;
      callbacks.onCompare([j, high]);
      comparisons++;
      await new Promise((r) => setTimeout(r, speed));
      if (arr[j] < pivot) {
        i++;
        const temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
        callbacks.onSwap([...arr]);
        swaps++;
        await new Promise((r) => setTimeout(r, speed));
      }
    }
    const temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;
    callbacks.onSwap([...arr]);
    swaps++;
    await new Promise((r) => setTimeout(r, speed));
    callbacks.onSorted(i + 1);
    return i + 1;
  };
  const quickSortHelper = async (low: number, high: number) => {
    if (low < high && !callbacks.shouldStop()) {
      const pivotIndex = await partition(low, high);
      await quickSortHelper(low, pivotIndex - 1);
      await quickSortHelper(pivotIndex + 1, high);
    }
  };
  await quickSortHelper(0, arr.length - 1);
  return { comparisons, swaps };
};
