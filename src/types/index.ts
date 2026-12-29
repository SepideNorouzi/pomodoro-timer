export type TimerMode = "pomodoro" | "short_break" | "long_break";

export const MODE_DURATIONS: Record<TimerMode, number> = {
  pomodoro: 25 * 60,
  short_break: 5 * 60,
  long_break: 15 * 60,
};

export type TimerStatus = "idle" | "running" | "paused";

export interface Task {
  id: string;
  name: string;
  totalSeconds: number;
  colorIndex: number;
  dateKey: string;
  dailySeconds: Record<string, number>;
}
