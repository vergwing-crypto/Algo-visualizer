export interface SortingCallbacks {
  onCompare: (indices: number[]) => void; // Подсветить сравниваемые
  onSwap: (array: number[]) => void; // Обновить массив после перестановки
  onSorted: (index: number) => void; // Пометить элемент как отсортированный
  shouldStop: () => boolean; // Проверить, не отменили ли сортировку
}
export interface SortingResult {
  comparisons: number;
  swaps: number;
}
export type SortingAlgorithm = (
  array: number[],
  callbacks: SortingCallbacks,
  speed: number,
) => Promise<SortingResult>;
export type AlgorithmName = "bubble" | "selection" | "quick" | "none";
