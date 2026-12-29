import { type Task } from "../../types";
import { formatDateHeading, formatDateLong } from "../../utils/date";
import { formatTime } from "../../utils/time";
import TaskItem from "./TaskItem";

interface TaskListProps {
  tasks: Task[];
}

const TaskList = ({ tasks }: TaskListProps) => {
  if (tasks.length === 0) {
    return (
      <div className="task-list task-list--empty">
        <p className="task-list__empty-msg">Add a task to begin your focus run.</p>
      </div>
    );
  }

  const groupedTasks = tasks.reduce<Record<string, Task[]>>((groups, task) => {
    (groups[task.dateKey] ??= []).push(task);
    return groups;
  }, {});
  const dateKeys = Object.keys(groupedTasks).sort((a, b) => b.localeCompare(a));

  return (
    <div className="task-list">
      {dateKeys.map((dateKey) => {
        const datedTasks = groupedTasks[dateKey];
        const dailyTotal = datedTasks.reduce(
          (total, task) => total + (task.dailySeconds[dateKey] ?? 0),
          0,
        );

        return (
          <section className="task-day" key={dateKey}>
            <header className="task-day__header">
              <div>
                <h3>{formatDateHeading(dateKey)}</h3>
                <span>{formatDateLong(dateKey)}</span>
              </div>
              <strong title="Study time for this day">{formatTime(dailyTotal)}</strong>
            </header>
            <div className="task-day__items">
              {datedTasks.map((task) => <TaskItem key={task.id} task={task} />)}
            </div>
          </section>
        );
      })}
    </div>
  );
};

export default TaskList;
