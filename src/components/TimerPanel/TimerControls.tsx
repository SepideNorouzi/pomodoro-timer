import React from "react";
import { useTimerContext } from "../../context/TimerContext";
import { Maximize, Minimize, Settings, TimerReset } from "lucide-react";

interface TimerControlsProps {
  onSettings: () => void;
  onExpand: () => void;
  isExpanded: boolean;
}

const TimerControls: React.FC<TimerControlsProps> = ({
  onSettings,
  onExpand,
  isExpanded,
}) => {
  const { status, start, pause, reset, playButtonClick, playStart } = useTimerContext();
  const isRunning = status === "running";
  const handlePrimaryAction = () => {
    if (isRunning) {
      playButtonClick();
      pause();
      return;
    }

    playStart();
    start();
  };

  return (
    <div className="timer-controls">
      {/* Primary Action Button - Wide horizontal block */}
      <button
        className="timer-controls__primary"
        onClick={handlePrimaryAction}
        type="button"
      >
        {isRunning ? "pause" : "start"}
      </button>

      {/* Secondary Action Buttons - Flush layout aligned perfectly to the corners */}
      <div className="timer-controls__secondary">
        {/* Reset Button */}
        <button
          className="timer-controls__icon-btn"
          onClick={() => {
            playButtonClick();
            reset();
          }}
          type="button"
          title="Reset timer"
          aria-label="Reset timer"
        >
          <TimerReset size={20} strokeWidth={3} />
        </button>

        {/* Settings Button */}
        <button
          className="timer-controls__icon-btn"
          onClick={() => {
            playButtonClick();
            onSettings();
          }}
          type="button"
          title="Settings"
          aria-label="Settings"
        >
          <Settings size={20} strokeWidth={3} />
        </button>

        {/* Expand Button */}
        <button
          className="timer-controls__icon-btn"
          onClick={() => {
            playButtonClick();
            onExpand();
          }}
          type="button"
          title={isExpanded ? "Exit expanded view" : "Expand"}
          aria-label={isExpanded ? "Exit expanded view" : "Expand"}
        >
          {isExpanded ? (
            <Minimize size={20} strokeWidth={3} />
          ) : (
            <Maximize size={20} strokeWidth={3} />
          )}
        </button>
      </div>
    </div>
  );
};

export default TimerControls;
