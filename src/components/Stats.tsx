import type { AlgorithmName } from "../types/sorting";
interface StatsProps {
  comparisons: number;
  swaps: number;
  algorithm: AlgorithmName;
}
const algorithmLabels: Record<AlgorithmName, string> = {
  none: "—",
  bubble: "Bubble Sort",
  selection: "Selection Sort",
  quick: "Quick Sort",
};
const algorithmComplexity: Record<AlgorithmName, string> = {
  none: "—",
  bubble: "O(n²)",
  selection: "O(n²)",
  quick: "O(n log n)",
};
export const Stats = ({ comparisons, swaps, algorithm }: StatsProps) => {
  return (
    <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-300 mb-6">
      <div className="bg-slate-800 px-4 py-2 rounded-lg">
        <span className="text-gray-400">Алгоритм: </span>
        <strong className="text-white">{algorithmLabels[algorithm]}</strong>
      </div>
      <div className="bg-slate-800 px-4 py-2 rounded-lg">
        <span className="text-gray-400">Сложность: </span>
        <strong className="text-yellow-400">
          {algorithmComplexity[algorithm]}
        </strong>
      </div>
      <div className="bg-slate-800 px-4 py-2 rounded-lg">
        <span className="text-gray-400">Сравнений: </span>
        <strong className="text-white">{comparisons}</strong>
      </div>
      <div className="bg-slate-800 px-4 py-2 rounded-lg">
        <span className="text-gray-400">Перестановок: </span>
        <strong className="text-white">{swaps}</strong>
      </div>
    </div>
  );
};
