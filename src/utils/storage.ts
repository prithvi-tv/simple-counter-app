const STORAGE_KEY = 'counter-app-state';

export const getCounterFromStorage = (): number => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === null) {
      return 0;
    }
    const parsed = JSON.parse(stored);
    return typeof parsed === 'number' ? parsed : 0;
  } catch {
    return 0;
  }
};

export const saveCounterToStorage = (value: number): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    console.error('Failed to save counter to localStorage');
  }
};

export const clearCounterFromStorage = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    console.error('Failed to clear counter from localStorage');
  }
};