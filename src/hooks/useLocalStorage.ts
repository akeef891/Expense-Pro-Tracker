import { useState, useEffect } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T, fallbackValue?: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item) {
        const parsed = JSON.parse(item);
        // If parsed data is empty array and we have a fallback, use fallback
        if (Array.isArray(parsed) && parsed.length === 0 && fallbackValue) {
          return fallbackValue;
        }
        return parsed;
      }
      return fallbackValue || initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return fallbackValue || initialValue;
    }
  });

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue] as const;
}