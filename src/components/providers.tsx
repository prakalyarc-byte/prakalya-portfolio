'use client';
import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { Discipline } from '@/lib/types';

const InterestContext = createContext<{
  interest: Discipline;
  setInterest: (v: Discipline) => void;
}>({ interest: 'All work', setInterest: () => {} });
export function Providers({ children }: { children: ReactNode }) {
  const [interest, updateInterest] = useState<Discipline>('All work');
  const setInterest = useCallback((v: Discipline) => updateInterest(v), []);
  return (
    <InterestContext.Provider value={{ interest, setInterest }}>
      {children}
    </InterestContext.Provider>
  );
}
export const useInterest = () => useContext(InterestContext);
