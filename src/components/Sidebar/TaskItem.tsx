import React, { type KeyboardEvent } from "react";
import { formatTime } from "../../utils/time";
import { useTaskContext } from "../../context/TaskContext";
import { Trash } from "lucide-react";
import { type Task } from "../../types";
import { useTimerContext } from "../../context/TimerContext";

interface TaskItemProps {
  task: Task;
}

const TaskItem: React.FC<TaskItemProps> = ({ task }) => {
  const { deleteTask, activeTaskId, setActiveTaskId } = useTaskContext();
  const { playButtonClick } = useTimerContext();
  const isActive = activeTaskId === task.id;
  const selectTask = () => {
    playButtonClick();
    setActiveTaskId(isActive ? null : task.id);
  };
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectTask();
    }
  };

  return (
    <div
      className={`task-item task-item--color-${task.colorIndex} ${isActive ? "is-active" : ""}`}
      onClick={selectTask}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-pressed={isActive}
    >
      {/* Dynamic left text with proper padding clearance */}
      <span className="task-item__name">
        {task.name}
      </span>

      {/* Centered actions pocket */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          playButtonClick();
          deleteTask(task.id);
        }}
        className="task-item__delete-btn"
        title="Delete task"
        aria-label="Delete task"
        type="button"
      >
        <Trash size={18} strokeWidth={2.5} />
      </button>

      {/* Monospaced retro clock readout safely inside the right border */}
      <span className="task-item__duration">
        {formatTime(task.totalSeconds)}
      </span>
    </div>
  );
};

export default TaskItem;
