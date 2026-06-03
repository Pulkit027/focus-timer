import { useState } from "react";
import Timer from "./components/Timer";
import SessionHistory from "./components/SessionHistory";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  const [sessions, setSessions] = useState([]);
  const [isDark, setIsDark] = useState(false);

  return (
    <div
      className={`min-h-screen p-8 transition-all ${
        isDark
          ? "bg-gray-900 text-white"
          : "bg-white text-black"
      }`}
    >
      <div className="max-w-xl mx-auto">
        <div className="flex justify-end mb-8">
          <ThemeToggle
            isDark={isDark}
            setIsDark={setIsDark}
          />
        </div>

        <Timer setSessions={setSessions} />

        <SessionHistory sessions={sessions} />
      </div>
    </div>
  );
}

export default App;