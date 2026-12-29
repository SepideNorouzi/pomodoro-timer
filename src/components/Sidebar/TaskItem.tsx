import React, { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Check, Pencil, Trash, X } from "lucide-react";
import { formatTime } from "../../utils/time";
import { useTaskContext } from "../../context/TaskContext";
import { useTimerContext } from "../../context/TimerContext";
import { type Task } from "../../types";

interface TaskItemProps {
  task: Task;
}

const TaskItem: React.FC<TaskItemProps> = ({ task }) => {
  const { deleteTask, updateTask, activeTaskId, setActiveTaskId } = useTaskContext();
  const { playButtonClick } = useTimerContext();
  const isActive = activeTaskId === task.id;
  const [isEditing, setIsEditing] = useState(false);
  const [draftName, setDraftName] = useState(task.name);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing) inputRef.current?.focus();
  }, [isEditing]);

  const startEditing = () => {
    setDraftName(task.name);
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setDraftName(task.name);
    setIsEditing(false);
  };

  const saveEditing = () => {
    if (!draftName.trim()) return;
    playButtonClick();
    updateTask(task.id, draftName);
    setIsEditing(false);
  };

  const selectTask = () => {
    if (isEditing) return;
    playButtonClick();
    setActiveTaskId(isActive ? null : task.id);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectTask();
    }
  };

  const handleEditKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") saveEditing();
    if (event.key === "Escape") cancelEditing();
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
      {isEditing ? (
        <input
          ref={inputRef}
          className="task-item__edit-field"
          value={draftName}
          maxLength={120}
          aria-label={`Rename ${task.name}`}
          onChange={(event) => setDraftName(event.target.value)}
          onKeyDown={handleEditKeyDown}
          onClick={(event) => event.stopPropagation()}
        />
      ) : (
        <span className="task-item__name">{task.name}</span>
      )}

      <div className="task-item__actions">
        {isEditing ? (
          <>
            <button
              onClick={(event) => { event.stopPropagation(); saveEditing(); }}
              className="task-item__action-btn task-item__save-btn"
              title="Save task name"
              aria-label="Save task name"
              type="button"
              disabled={!draftName.trim()}
            >
              <Check size={16} strokeWidth={3} />
            </button>
            <button
              onClick={(event) => { event.stopPropagation(); cancelEditing(); }}
              className="task-item__action-btn"
              title="Cancel editing"
              aria-label="Cancel editing"
              type="button"
            >
              <X size={16} strokeWidth={3} />
            </button>
          </>
        ) : (
          <button
            onClick={(event) => { event.stopPropagation(); playButtonClick(); startEditing(); }}
            className="task-item__action-btn"
            title="Edit task name"
            aria-label="Edit task name"
            type="button"
          >
            <Pencil size={16} strokeWidth={2.5} />
          </button>
        )}
      </div>

      <button
        onClick={(event) => {
          event.stopPropagation();
          playButtonClick();
          deleteTask(task.id);
        }}
        className="task-item__delete-btn"
        title="Delete task"
        aria-label="Delete task"
        type="button"
      >
        <Trash size={17} strokeWidth={2.5} />
      </button>

      <span className="task-item__duration">{formatTime(task.totalSeconds)}</span>
    </div>
  );
};

export default TaskItem;
