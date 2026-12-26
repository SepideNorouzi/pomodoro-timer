import DurationSetting from "./DurationSetting";
import { useTimerContext } from "../../context/TimerContext";
import { useEffect } from "react";
import { X } from "lucide-react";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SettingsModal = ({ isOpen, onClose }: SettingsModalProps) => {
  const { durations, updateDuration, playButtonClick } = useTimerContext();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="settings-backdrop" onMouseDown={onClose}>
      <div
        className="settings-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button
          className="settings-modal__close pixel-button"
          onClick={() => {
            playButtonClick();
            onClose();
          }}
          type="button"
          aria-label="Close settings"
        >
          <X size={18} strokeWidth={3} />
        </button>
        <div className="settings-modal__heading">
          <p className="eyebrow">Tune your run</p>
          <h2 id="settings-title">Session settings</h2>
        </div>
        <div className="settings-modal__content">
          <DurationSetting
            title="Pomodoro"
            value={durations.pomodoro / 60}
            onIncrement={() =>
              updateDuration("pomodoro", durations.pomodoro / 60 + 1)
            }
            onDecrement={() =>
              updateDuration(
                "pomodoro",
                Math.max(1, durations.pomodoro / 60 - 1),
              )
            }
          />

          <DurationSetting
            title="Short Break"
            value={durations.short_break / 60}
            onIncrement={() =>
              updateDuration("short_break", durations.short_break / 60 + 1)
            }
            onDecrement={() =>
              updateDuration(
                "short_break",
                Math.max(1, durations.short_break / 60 - 1),
              )
            }
          />

          <DurationSetting
            title="Long Break"
            value={durations.long_break / 60}
            onIncrement={() =>
              updateDuration("long_break", durations.long_break / 60 + 1)
            }
            onDecrement={() =>
              updateDuration(
                "long_break",
                Math.max(1, durations.long_break / 60 - 1),
              )
            }
          />
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
