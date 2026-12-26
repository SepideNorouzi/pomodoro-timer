import { useCallback, useEffect, useRef, useState } from "react";
import { MODE_DURATIONS, type TimerMode, type TimerStatus } from "../types";

export interface UseTimerReturn {
  mode: TimerMode;
  status: TimerStatus;
  secondsLeft: number;
  progress: number;
  durations: Record<TimerMode, number>;
  updateDuration: (mode: TimerMode, minutes: number) => void;
  setMode: (mode: TimerMode) => void;
  setOnTick: (callback: (elapsedSeconds: number) => void) => void;
  setOnComplete: (callback: () => void) => void;
  start: () => void;
  pause: () => void;
  reset: () => void;
}

const TIMER_REFRESH_MS = 250;

/**
 * A deadline-based countdown. The screen may sleep or a tab may be throttled,
 * but each refresh derives the remaining time from the real clock so it never
 * drifts behind real time.
 */
export function useTimer(): UseTimerReturn {
  const [mode, setModeState] = useState<TimerMode>("pomodoro");
  const [status, setStatus] = useState<TimerStatus>("idle");
  const [durations, setDurations] = useState<Record<TimerMode, number>>(MODE_DURATIONS);
  const [secondsLeft, setSecondsLeft] = useState(MODE_DURATIONS.pomodoro);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const deadlineRef = useRef<number | null>(null);
  const modeRef = useRef(mode);
  const durationsRef = useRef(durations);
  const secondsLeftRef = useRef(secondsLeft);
  const onTickRef = useRef<((elapsedSeconds: number) => void) | null>(null);
  const onCompleteRef = useRef<(() => void) | null>(null);

  const clearTimer = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    deadlineRef.current = null;
  }, []);

  const setRemainingSeconds = useCallback((nextSeconds: number) => {
    secondsLeftRef.current = nextSeconds;
    setSecondsLeft(nextSeconds);
  }, []);

  const completeSession = useCallback(() => {
    const completedMode = modeRef.current;
    clearTimer();
    setStatus("idle");
    setRemainingSeconds(durationsRef.current[completedMode]);
    onCompleteRef.current?.();
  }, [clearTimer, setRemainingSeconds]);

  const syncTimer = useCallback(() => {
    if (deadlineRef.current === null) return;

    const nextSeconds = Math.max(0, Math.ceil((deadlineRef.current - Date.now()) / 1000));
    const elapsedSeconds = Math.max(0, secondsLeftRef.current - nextSeconds);

    if (elapsedSeconds > 0) {
      onTickRef.current?.(elapsedSeconds);
      setRemainingSeconds(nextSeconds);
    }

    if (nextSeconds === 0) {
      completeSession();
    }
  }, [completeSession, setRemainingSeconds]);

  const start = useCallback(() => {
    if (intervalRef.current !== null) return;

    const remaining = secondsLeftRef.current;
    if (remaining <= 0) {
      setRemainingSeconds(durationsRef.current[modeRef.current]);
      return;
    }

    deadlineRef.current = Date.now() + remaining * 1000;
    setStatus("running");
    intervalRef.current = setInterval(syncTimer, TIMER_REFRESH_MS);
  }, [setRemainingSeconds, syncTimer]);

  const pause = useCallback(() => {
    syncTimer();
    if (intervalRef.current === null) return;
    clearTimer();
    setStatus("paused");
  }, [clearTimer, syncTimer]);

  const reset = useCallback(() => {
    clearTimer();
    setStatus("idle");
    setRemainingSeconds(durationsRef.current[modeRef.current]);
  }, [clearTimer, setRemainingSeconds]);

  const setMode = useCallback(
    (nextMode: TimerMode) => {
      if (nextMode === modeRef.current) return;
      clearTimer();
      modeRef.current = nextMode;
      setModeState(nextMode);
      setStatus("idle");
      setRemainingSeconds(durationsRef.current[nextMode]);
    },
    [clearTimer, setRemainingSeconds],
  );

  const updateDuration = useCallback(
    (targetMode: TimerMode, minutes: number) => {
      const safeMinutes = Number.isFinite(minutes) ? Math.max(1, Math.round(minutes)) : 1;
      const nextDuration = safeMinutes * 60;

      durationsRef.current = { ...durationsRef.current, [targetMode]: nextDuration };
      setDurations(durationsRef.current);

      if (targetMode === modeRef.current) {
        clearTimer();
        setStatus("idle");
        setRemainingSeconds(nextDuration);
      }
    },
    [clearTimer, setRemainingSeconds],
  );

  const setOnTick = useCallback((callback: (elapsedSeconds: number) => void) => {
    onTickRef.current = callback;
  }, []);

  const setOnComplete = useCallback((callback: () => void) => {
    onCompleteRef.current = callback;
  }, []);

  useEffect(() => clearTimer, [clearTimer]);

  const total = durations[mode] || 1;
  const progress = Math.min(1, Math.max(0, 1 - secondsLeft / total));

  return {
    mode,
    status,
    secondsLeft,
    progress,
    durations,
    updateDuration,
    setMode,
    setOnTick,
    setOnComplete,
    start,
    pause,
    reset,
  };
}
