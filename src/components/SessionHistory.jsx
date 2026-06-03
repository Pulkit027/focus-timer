function SessionHistory({ sessions }) {
  return (
    <div className="mt-10">
      <h2 className="text-2xl font-semibold mb-4">
        Session History
      </h2>

      {sessions.length === 0 ? (
        <p>No sessions yet.</p>
      ) : (
        <ul className="space-y-3">
          {sessions.map((session, index) => (
            <li
              key={index}
              className="border p-3 rounded"
            >
              <p>
                Duration: {session.duration}
              </p>

              <p>
                Completed: {session.completedAt}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SessionHistory;