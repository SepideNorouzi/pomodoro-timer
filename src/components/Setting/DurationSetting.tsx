import { useTimerContext } from "../../context/TimerContext";

interface DurationSettingProps {
  title: string;
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
}

const DurationSetting = ({
  title,
  value,
  onIncrement,
  onDecrement,
}: DurationSettingProps) => {
  const { playButtonClick } = useTimerContext();

  return (
    <section className="duration-setting">
      <h3>{title}</h3>

      <div className="duration-setting__controls">
        <button
          onClick={() => {
            playButtonClick();
            onDecrement();
          }}
          type="button"
          className="duration-setting__button"
          aria-label={`Decrease ${title} duration`}
        >
          −
        </button>

        <output className="duration-setting__value">{value}:00</output>

        <button
          onClick={() => {
            playButtonClick();
            onIncrement();
          }}
          type="button"
          className="duration-setting__button"
          aria-label={`Increase ${title} duration`}
        >
          +
        </button>
      </div>
    </section>
  );
};

export default DurationSetting;
