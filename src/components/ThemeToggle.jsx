function ThemeToggle({ isDark, setIsDark }) {
  return (
    <button
      onClick={() => setIsDark(!isDark)}
      className="px-4 py-2 border rounded"
    >
      {isDark ? " Light Mode" : " Dark Mode"}
    </button>
  );
}

export default ThemeToggle;