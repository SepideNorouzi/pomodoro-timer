import React from "react";
import { useTimerContext } from "../../context/TimerContext";
import { formatTime } from "../../utils/time";

const TimerDisplay: React.FC = () => {
  const { secondsLeft } = useTimerContext();
  return (
    <div className="timer-display">
      <time
        className="timer-display__time"
        dateTime={`PT${secondsLeft}S`}
        aria-label={`${Math.ceil(secondsLeft / 60)} minutes remaining`}
      >
        {formatTime(secondsLeft)}
      </time>
    </div>
  );
};

export default TimerDisplay;
