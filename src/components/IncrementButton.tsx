interface Props {
  onClick: () => void;
}

export const IncrementButton = ({ onClick }: Props): JSX.Element => {
  return (
    <button
      onClick={onClick}
      className="flex items-center justify-center w-16 h-16 bg-green-500 hover:bg-green-600 active:bg-green-700 text-white rounded-full shadow-lg transition-colors duration-150 font-bold text-2xl"
      aria-label="Increment counter"
    >
      +
    </button>
  );
};