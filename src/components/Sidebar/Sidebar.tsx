import TaskList from "./TaskList";
import { useTaskContext } from "../../context/TaskContext";
import { useTimerContext } from "../../context/TimerContext";
import { formatTime } from "../../utils/time";
import { CalendarDays, Clock3, Sparkles, Target } from "lucide-react";
import { getDateKey } from "../../utils/date";

const MODE_LABELS = {
  pomodoro: "Focus run",
  short_break: "Short recharge",
  long_break: "Long recharge",
};

const Sidebar = () => {
  const { tasks, activeTaskId } = useTaskContext();
  const { mode, status } = useTimerContext();
  const activeTask = tasks.find((task) => task.id === activeTaskId);
  const totalFocusSeconds = tasks.reduce((total, task) => total + task.totalSeconds, 0);
  const todayStudySeconds = tasks.reduce(
    (total, task) => total + (task.dailySeconds[getDateKey()] ?? 0),
    0,
  );

  return (
    <aside className="sidebar" aria-label="Focus dashboard">
      <header className="sidebar__header">
        <div>
          <p className="sidebar__eyebrow">Focus dashboard</p>
          <h2>Study quest log</h2>
        </div>
        <Sparkles className="sidebar__sparkles" size={28} strokeWidth={2.5} />
      </header>

      <section className="sidebar__current-task" aria-label="Current task">
        <div className="sidebar__card-icon"><Target size={18} strokeWidth={3} /></div>
        <div>
          <p className="sidebar__label">Now focusing</p>
          <p className="sidebar__task-name">
            {activeTask?.name ?? "Choose a task to begin"}
          </p>
        </div>
      </section>

      <section className="sidebar__stats" aria-label="Focus statistics">
        <div className="sidebar__stat">
          <Clock3 size={16} strokeWidth={3} />
          <span>Today</span>
          <strong>{formatTime(todayStudySeconds)}</strong>
        </div>
        <div className="sidebar__stat">
          <CalendarDays size={16} strokeWidth={3} />
          <span>All time</span>
          <strong>{formatTime(totalFocusSeconds)}</strong>
        </div>
      </section>

      <div className="sidebar__tasks">
        <div className="sidebar__tasks-title">
          <span>Quest history</span>
          <span>{tasks.length.toString().padStart(2, "0")}</span>
        </div>
        <TaskList tasks={tasks} />
      </div>

      <footer className="sidebar__status">
        <span className={`sidebar__status-dot is-${status}`} aria-hidden="true" />
        <span>{status === "running" ? "In progress" : MODE_LABELS[mode]}</span>
      </footer>
    </aside>
  );
};

export default Sidebar;
