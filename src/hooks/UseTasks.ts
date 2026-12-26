import { useState, useCallback, useEffect } from "react";
import { type Task } from "../types";

const TASKS_STORAGE_KEY = "pomodoro-tasks";
const LEGACY_TASKS_STORAGE_KEY = "tasks";
const TASK_COLOR_COUNT = 6;

type StoredTask = Omit<Task, "colorIndex"> & { colorIndex?: unknown };

function isStoredTask(task: unknown): task is StoredTask {
  if (typeof task !== "object" || task === null) return false;

  const candidate = task as Record<string, unknown>;
  return (
    typeof candidate.id === "string" &&
    typeof candidate.name === "string" &&
    typeof candidate.totalSeconds === "number" &&
    Number.isFinite(candidate.totalSeconds) &&
    candidate.totalSeconds >= 0
  );
}

export interface UseTasksReturn {
  tasks: Task[];
  addTask: (name: string) => void;
  logTime: (id: string, seconds: number) => void; // called by timer each tick
  deleteTask: (id: string) => void;
  activeTaskId: string | null;
  setActiveTaskId: (id: string | null) => void;
}

export function useTasks(): UseTasksReturn {
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null);

  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const savedTasks =
        localStorage.getItem(TASKS_STORAGE_KEY) ??
        localStorage.getItem(LEGACY_TASKS_STORAGE_KEY);
      if (!savedTasks) return [];
      const parsed: unknown = JSON.parse(savedTasks);
      if (!Array.isArray(parsed)) return [];

      return parsed.filter(isStoredTask).map((task, index) => ({
        ...task,
        colorIndex:
          typeof task.colorIndex === "number" &&
          Number.isInteger(task.colorIndex) &&
          task.colorIndex >= 0
            ? task.colorIndex % TASK_COLOR_COUNT
            : index % TASK_COLOR_COUNT,
      }));
    } catch {
      return [];
    }
  });

  // Add a new task
  // crypto.randomUUID() for IDs — it's built into every modern browser,
  // no uuid package needed. Each task starts with 0 seconds logged.
  const addTask = useCallback((name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return; // never add empty tasks

    setTasks((previousTasks) => [
      ...previousTasks,
      {
        id: crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        name: trimmed,
        totalSeconds: 0,
        colorIndex: previousTasks.length % TASK_COLOR_COUNT,
      },
    ]);
  }, []);

  // Log elapsed seconds to a specific task
  // This will be called from App.tsx when the timer ticks and a task
  // is "active". It finds the task by id and increments its totalSeconds.
  const logTime = useCallback((id: string, seconds: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, totalSeconds: task.totalSeconds + seconds }
          : task,
      ),
    );
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
    setActiveTaskId((currentId) => (currentId === id ? null : currentId));
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // The timer remains usable when storage is unavailable or full.
    }
  }, [tasks]);

  return { tasks, addTask, logTime, deleteTask, activeTaskId, setActiveTaskId };
}
