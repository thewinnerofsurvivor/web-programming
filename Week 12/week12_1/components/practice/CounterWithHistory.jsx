// CounterWithHistory: Week 12 Monday practice (originally the code challenge).
//
// Two state variables, as the hint suggests:
//   count   the current number
//   history every value count has had, oldest first (starts as [0])
//
// The last item of history is always equal to count, so Undo can step back
// by dropping that last item and reading the one before it.
const { useState } = React;

const HISTORY_SHOWN = 5;

function CounterWithHistory() {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState([0]);

  // One place that changes count, so history can never fall out of step.
  // History only grows when the value really changes (Reset at 0 adds nothing).
  function changeTo(next) {
    if (next === count) return;
    setCount(next);
    setHistory((prev) => [...prev, next]); // new array, never push()
  }

  function undo() {
    if (history.length < 2) return;
    setCount(history[history.length - 2]);
    setHistory((prev) => prev.slice(0, -1)); // slice also returns a new array
  }

  const lastFive = history.slice(-HISTORY_SHOWN);
  const canUndo = history.length > 1;

  return (
    <div className="panel counter">
      <p className="count" aria-live="polite">
        <span className="sr-only">Count: </span>
        {count}
      </p>

      <div className="controls">
        <button className="btn" onClick={() => changeTo(count + 1)}>+1</button>
        <button className="btn" onClick={() => changeTo(count - 1)}>-1</button>
        <button className="btn" onClick={() => changeTo(0)} disabled={count === 0}>
          Reset
        </button>
        <button className="btn warm" onClick={undo} disabled={!canUndo}>
          Undo
        </button>
      </div>

      <p className="history">
        History (last {HISTORY_SHOWN}):{" "}
        <code className="history-values">[{lastFive.join(", ")}]</code>
      </p>
      <p className="history-meta">
        {history.length - 1} change{history.length === 2 ? "" : "s"} recorded
        {canUndo ? "" : " · nothing to undo"}
      </p>
    </div>
  );
}
