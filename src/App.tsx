import { useEffect, useState } from "react";
import ModeSelector from "./components/TimerPanel/ModeSelector";
import TimerDisplay from "./components/TimerPanel/TimerDisplay";
import TimerControls from "./components/TimerPanel/TimerControls";
import ProgressBar from "./components/TimerPanel/ProgressBar";
import TaskInput from "./components/TaskInput/TaskInput";
import Sidebar from "./components/Sidebar/Sidebar";
import SettingsModal from "./components/Setting/SettingsModal";
import { useTaskContext } from "./context/TaskContext";
import { useTimerContext } from "./context/TimerContext";
import LifeCounter from "./components/Design/LifeCounter";

const App = () => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const { activeTaskId, logTime } = useTaskContext();
  const { setOnTick } = useTimerContext();

  useEffect(() => {
    setOnTick((elapsedSeconds) => {
      if (activeTaskId) {
        logTime(activeTaskId, elapsedSeconds);
      }
    });
  }, [activeTaskId, logTime, setOnTick]);

  const handleSettings = () => {
    setIsSettingsOpen(true);
  };
  const closeSettings = () => {
    setIsSettingsOpen(false);
  };

  const handleExpand = () => {
    setIsExpanded((prev) => !prev);
  };

  return (
    <>
      <div className="app">
        <LifeCounter />
        <main className={`timer-panel ${isExpanded ? "expanded" : ""}`}>
          <div className="timer-workspace">
            <section className="timer-container">
              <ModeSelector />

              <TimerDisplay />

              <TimerControls
                onSettings={handleSettings}
                onExpand={handleExpand}
                isExpanded={isExpanded}
              />
            </section>

            <ProgressBar />

            {!isExpanded && <TaskInput />}
          </div>
        </main>

        {!isExpanded && <Sidebar />}

        <SettingsModal isOpen={isSettingsOpen} onClose={closeSettings} />
      </div>
    </>
  );
};

export default App;
