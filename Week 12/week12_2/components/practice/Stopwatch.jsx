// Exercise 3: Stopwatch with cleanup.
//   - seconds (0) and running (false) are the only state
//   - the effect depends on [running]: when running is false it returns early
//     and starts nothing
//   - when running is true it starts setInterval and returns a cleanup that
//     calls clearInterval. The cleanup runs when running changes (Stop/Reset)
//     or when the component unmounts, so no interval is ever left behind.
//   - setSeconds(s => s + 1) uses a functional update, so the interval
//     callback never reads a stale seconds value
function formatTime(totalSeconds) {
  const m = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const s = String(totalSeconds % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function Stopwatch() {
  const [seconds, setSeconds] = React.useState(0);
  const [running, setRunning] = React.useState(false);

  React.useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id); // runs when running changes or on unmount
  }, [running]);

  const reset = () => {
    setRunning(false);
    setSeconds(0);
  };

  return (
    <div className="panel stopwatch">
      <p className="time" aria-live="off">{formatTime(seconds)}</p>
      <p className="time-raw">{seconds}s</p>

      <div className="controls">
        <button
          type="button"
          className="btn primary"
          disabled={running}
          onClick={() => setRunning(true)}
        >
          Start
        </button>
        <button
          type="button"
          className="btn warm"
          disabled={!running}
          onClick={() => setRunning(false)}
        >
          Stop
        </button>
        <button
          type="button"
          className="btn"
          disabled={seconds === 0 && !running}
          onClick={reset}
        >
          Reset
        </button>
      </div>

      <p className="status" aria-live="polite">
        {running ? "Running: one interval active" : "Stopped: interval cleared"}
      </p>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<Stopwatch />);
