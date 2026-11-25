import { useState, useRef, useCallback } from "react";
import { Bar } from "./Bar";
import { ControlPanel } from "./ControlPanel";
import { Stats } from "./Stats";
import type { AlgorithmName, SortingResult } from "../types/sorting";
import { bubbleSort } from "./algoritms/bubbleSort";
import { selectionSort } from "./algoritms/selectionSort";
import { quickSort } from "./algoritms/quickSort";

const generateArray = (size: number): number[] => {
  const array: number[] = [];
  for (let i = 0; i < size; i++) {
    array.push(Math.floor(Math.random() * 90) + 10);
  }
  return array;
};
const algorithms = {
  bubble: bubbleSort,
  selection: selectionSort,
  quick: quickSort,
};
const SortingVisualizer = () => {
  const [arraySize, setArraySize] = useState<number>(30);
  const [speed, setSpeed] = useState<number>(50);
  const [isSorting, setIsSorting] = useState<boolean>(false);
  const [currentAlgorithm, setCurrentAlgorithm] =
    useState<AlgorithmName>("none");
  const [array, setArray] = useState<number[]>(generateArray(30));
  const [comparing, setComparing] = useState<number[]>([]);
  const [sorted, setSorted] = useState<number[]>([]);
  const [stats, setStats] = useState<SortingResult>({
    comparisons: 0,
    swaps: 0,
  });
  const sortingRef = useRef<boolean>(false);
  const handleGenerate = () => {
    sortingRef.current = false;
    setIsSorting(false);
    setCurrentAlgorithm("none");
    setArray(generateArray(arraySize));
    setComparing([]);
    setSorted([]);
    setStats({ comparisons: 0, swaps: 0 });
  };
  const handleSizeChange = (newSize: number) => {
    setArraySize(newSize);
    setArray(generateArray(newSize));
    setComparing([]);
    setSorted([]);
    setStats({ comparisons: 0, swaps: 0 });
    setCurrentAlgorithm("none");
  };
  const handleSpeedChange = (newSpeed: number) => {
    setSpeed(newSpeed);
  };
  const runAlgorithm = useCallback(
    async (algorithmName: AlgorithmName) => {
      if (isSorting || algorithmName === "none") return;
      setIsSorting(true);
      sortingRef.current = true;
      setCurrentAlgorithm(algorithmName);
      setSorted([]);
      setStats({ comparisons: 0, swaps: 0 });
      const algorithm = algorithms[algorithmName];
      const result = await algorithm(
        array,
        {
          onCompare: (indices) => setComparing(indices),
          onSwap: (newArray) => setArray(newArray),
          onSorted: (index) => setSorted((prev) => [...prev, index]),
          shouldStop: () => !sortingRef.current,
        },
        speed,
      );
      // Если сортировка не была отменена — красим всё в зелёный
      if (sortingRef.current) {
        const allIndices = Array.from({ length: array.length }, (_, i) => i);
        setSorted(allIndices);
      }
      setStats(result);
      setComparing([]);
      setIsSorting(false);
      sortingRef.current = false;
    },
    [array, isSorting, speed],
  );
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-slate-900">
      <h1 className="text-3xl font-bold mb-6 text-blue-400">
        Визуализатор Алгоритмов
      </h1>
      <ControlPanel
        arraySize={arraySize}
        speed={speed}
        isSorting={isSorting}
        currentAlgorithm={currentAlgorithm}
        onSizeChange={handleSizeChange}
        onSpeedChange={handleSpeedChange}
        onGenerate={handleGenerate}
        onSort={runAlgorithm}
      />
      <Stats
        comparisons={stats.comparisons}
        swaps={stats.swaps}
        algorithm={currentAlgorithm}
      />
      <div className="flex items-end justify-center gap-1 h-64">
        {array.map((value, idx) => (
          <Bar
            key={idx}
            value={value}
            isComparing={comparing.includes(idx)}
            isSorted={sorted.includes(idx)}
          />
        ))}
      </div>
    </div>
  );
};
export default SortingVisualizer;
