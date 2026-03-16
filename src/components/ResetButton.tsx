interface Props {
  onClick: () => void;
}

export const ResetButton = ({ onClick }: Props): JSX.Element => {
  return (
    <button
      onClick={onClick}
      className="flex items-center justify-center w-16 h-16 bg-gray-500 hover:bg-gray-600 active:bg-gray-700 text-white rounded-full shadow-lg transition-colors duration-150 font-bold text-sm"
      aria-label="Reset counter to zero"
    >
      ↻
    </button>
  );
};