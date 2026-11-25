interface BarProps {
  value: number;
  isComparing: boolean;
  isSorted: boolean;
}
export const Bar = ({ value, isComparing, isSorted }: BarProps) => {
  let bgColor = "bg-blue-500";
  if (isComparing) bgColor = "bg-red-500";
  if (isSorted) bgColor = "bg-green-500";
  return (
    <div
      className={`w-4 ${bgColor} transition-all duration-100 rounded-t-sm`}
      style={{ height: `${value * 2.5}px` }}
    />
  );
};
