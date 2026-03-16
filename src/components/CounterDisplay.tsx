interface Props {
  value: number;
}

export const CounterDisplay = ({ value }: Props): JSX.Element => {
  return (
    <div className="flex items-center justify-center p-8 bg-white rounded-2xl shadow-lg border border-gray-100">
      <span className="text-8xl font-bold text-gray-800 tabular-nums">
        {value}
      </span>
    </div>
  );
};