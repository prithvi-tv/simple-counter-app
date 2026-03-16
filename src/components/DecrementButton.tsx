interface Props {
  onClick: () => void;
}

export const DecrementButton = ({ onClick }: Props): JSX.Element => {
  return (
    <button
      onClick={onClick}
      className="flex items-center justify-center w-16 h-16 bg-red-500 hover:bg-red-600 active:bg-red-700 text-white rounded-full shadow-lg transition-colors duration-150 font-bold text-2xl"
      aria-label="Decrement counter"
    >
      −
    </button>
  );
};