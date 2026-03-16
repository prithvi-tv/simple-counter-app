import { useState, useEffect, useCallback } from 'react';
import { CounterDisplay } from '../components/CounterDisplay';
import { CounterControls } from '../components/CounterControls';
import { getCounterFromStorage, saveCounterToStorage } from '../utils/storage';

export const CounterPage = (): JSX.Element => {
  const [counter, setCounter] = useState<number>(0);

  useEffect(() => {
    const savedCounter = getCounterFromStorage();
    setCounter(savedCounter);
  }, []);

  useEffect(() => {
    saveCounterToStorage(counter);
  }, [counter]);

  const handleIncrement = useCallback((): void => {
    setCounter(prev => prev + 1);
  }, []);

  const handleDecrement = useCallback((): void => {
    setCounter(prev => prev - 1);
  }, []);

  const handleReset = useCallback((): void => {
    setCounter(0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Counter</h1>
          <p className="text-gray-600">Simple counting made easy</p>
        </div>
        
        <CounterDisplay value={counter} />
        
        <CounterControls
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
          onReset={handleReset}
        />
      </div>
    </div>
  );
};