function Timer() {
  return (
    <div className="text-center">
      <h1 className="text-5xl font-bold mb-6">
        00:00
      </h1>

      <div className="flex gap-4 justify-center">
        <button className="px-4 py-2 bg-green-500 text-white rounded">
          Start
        </button>

        <button className="px-4 py-2 bg-red-500 text-white rounded">
          Stop
        </button>

        <button className="px-4 py-2 bg-gray-500 text-white rounded">
          Reset
        </button>
      </div>
    </div>
  );
}

export default Timer;