import Timer from "./components/Timer";
import SessionHistory from "./components/SessionHistory";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  return (
    <div className="min-h-screen p-8">
      <div className="max-w-xl mx-auto">

        <div className="flex justify-end mb-8">
          <ThemeToggle />
        </div>

        <Timer />

        <SessionHistory />

      </div>
    </div>
  );
}

export default App;