import { DecrementButton } from './DecrementButton';
import { IncrementButton } from './IncrementButton';
import { ResetButton } from './ResetButton';

interface Props {
  onIncrement: () => void;
  onDecrement: () => void;
  onReset: () => void;
}

export const CounterControls = ({ onIncrement, onDecrement, onReset }: Props): JSX.Element => {
  return (
    <div className="flex items-center justify-center gap-4 p-6">
      <DecrementButton onClick={onDecrement} />
      <ResetButton onClick={onReset} />
      <IncrementButton onClick={onIncrement} />
    </div>
  );
};