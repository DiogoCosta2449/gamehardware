import { useEffect, useState } from 'react';
import { loadJson, saveJson } from '../services/storage';

export function usePersistedState(key, initialValue) {
  const [state, setState] = useState(() => {
    const stored = loadJson(key, undefined);
    return stored !== undefined && stored !== null ? stored : initialValue;
  });

  useEffect(() => {
    saveJson(key, state);
  }, [key, state]);

  return [state, setState];
}
