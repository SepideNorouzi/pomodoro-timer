
import { createContext, useContext, useEffect, type ReactNode } from "react";

import { useTimer } from "../hooks/UseTimer";
import { useSound } from "../hooks/UseSound";

type TimerContextValue = ReturnType<typeof useTimer> & ReturnType<typeof useSound>;

const TimerContext = createContext<TimerContextValue | undefined>(undefined);

interface TimerProviderProps {
  children: ReactNode;
}

export const TimerProvider = ({ children }: TimerProviderProps) => {
  const timer = useTimer();
  const sounds = useSound();
  const { setOnComplete } = timer;
  const { playComplete } = sounds;

  useEffect(() => {
    setOnComplete(() => {
      playComplete();
    });
  }, [playComplete, setOnComplete]);

  return (
    <TimerContext.Provider value={{ ...timer, ...sounds }}>
      {children}
    </TimerContext.Provider>
  );
};

export const useTimerContext = () => {
  const context = useContext(TimerContext);

  if (!context) {
    throw new Error("useTimerContext must be used within TimerProvider");
  }

  return context;
};
