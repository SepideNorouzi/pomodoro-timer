import { useState, type KeyboardEvent } from "react";
import { useTaskContext } from "../../context/TaskContext";
import { useTimerContext } from "../../context/TimerContext";

const TaskInput = () => {
  const [value, setValue] = useState<string>("");
  const { addTask } = useTaskContext();
  const { playButtonClick } = useTimerContext();

  const handleAdd = () => {
    if (!value.trim()) return; // don't submit empty strings
    playButtonClick();
    addTask(value);
    setValue(""); // reset field after submission
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleAdd();
  };

  return (
    <div className="task-input">
      <input
        className="task-input__field"
        type="text"
        placeholder="What are you working on?"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        maxLength={120}
        aria-label="Task name"
      />
      <button
        className="task-input__btn"
        onClick={handleAdd}
        type="button"
        disabled={!value.trim()}
      >
        Add task
      </button>
    </div>
  );
};

export default TaskInput;
