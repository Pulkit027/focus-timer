import { useState, useEffect } from "react";

function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  const startTimer = () => {
    setIsRunning(true);
  };

  const stopTimer = () => {
    setIsRunning(false);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  const formatTime = (secs) => {
    const minutes = Math.floor(secs / 60);
    const remainingSeconds = secs % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  return (
    <div className="text-center">
      <h1 className="text-5xl font-bold mb-6">
        {formatTime(seconds)}
      </h1>

      <div className="flex gap-4 justify-center">
        <button
          onClick={startTimer}
          className="px-4 py-2 bg-green-500 text-white rounded"
        >
          Start
        </button>

        <button
          onClick={stopTimer}
          className="px-4 py-2 bg-red-500 text-white rounded"
        >
          Stop
        </button>

        <button
          onClick={resetTimer}
          className="px-4 py-2 bg-gray-500 text-white rounded"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Timer;