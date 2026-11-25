import type { AlgorithmName } from "../types/sorting";
interface ControlPanelProps {
  arraySize: number;
  speed: number;
  isSorting: boolean;
  currentAlgorithm: AlgorithmName;
  onSizeChange: (size: number) => void;
  onSpeedChange: (speed: number) => void;
  onGenerate: () => void;
  onSort: (algorithm: AlgorithmName) => void;
}
export const ControlPanel = ({
  arraySize,
  speed,
  isSorting,
  currentAlgorithm,
  onSizeChange,
  onSpeedChange,
  onGenerate,
  onSort,
}: ControlPanelProps) => {
  return (
    <div className="flex flex-col items-center gap-4 mb-6 p-4 bg-slate-800 rounded-lg">
      {/* Слайдеры */}
      <div className="flex flex-wrap gap-6">
        <div className="flex flex-col items-center">
          <label className="text-sm text-gray-300 mb-1">
            Размер массива: {arraySize}
          </label>
          <input
            type="range"
            min="10"
            max="100"
            value={arraySize}
            onChange={(e) => onSizeChange(parseInt(e.target.value))}
            disabled={isSorting}
            className="w-32 accent-blue-500"
          />
        </div>
        <div className="flex flex-col items-center">
          <label className="text-sm text-gray-300 mb-1">
            Скорость: {101 - speed}
          </label>
          <input
            type="range"
            min="1"
            max="100"
            value={101 - speed}
            onChange={(e) => onSpeedChange(101 - parseInt(e.target.value))}
            disabled={isSorting}
            className="w-32 accent-blue-500"
          />
        </div>
      </div>
      {/* Кнопки */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={onGenerate}
          disabled={isSorting}
          className="px-5 py-2 bg-gray-700 hover:bg-gray-600 disabled:opacity-50 rounded-lg font-medium transition"
        >
          Новый массив
        </button>
        <button
          onClick={() => onSort("bubble")}
          disabled={isSorting}
          className={`px-5 py-2 rounded-lg font-medium transition ${
            currentAlgorithm === "bubble"
              ? "bg-blue-400 text-white"
              : "bg-blue-600 hover:bg-blue-500 disabled:opacity-50"
          }`}
        >
          Bubble Sort
        </button>
        <button
          onClick={() => onSort("selection")}
          disabled={isSorting}
          className={`px-5 py-2 rounded-lg font-medium transition ${
            currentAlgorithm === "selection"
              ? "bg-purple-400 text-white"
              : "bg-purple-600 hover:bg-purple-500 disabled:opacity-50"
          }`}
        >
          Selection Sort
        </button>
        <button
          onClick={() => onSort("quick")}
          disabled={isSorting}
          className={`px-5 py-2 rounded-lg font-medium transition ${
            currentAlgorithm === "quick"
              ? "bg-emerald-400 text-white"
              : "bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50"
          }`}
        >
          Quick Sort
        </button>
      </div>
    </div>
  );
};
