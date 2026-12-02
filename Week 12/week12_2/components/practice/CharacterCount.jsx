// CharacterCount: slide 43 practice, "add a live character count to any
// input using useEffect".
//
// Slide 35 warns: if a value can be CALCULATED from state, compute it while
// rendering; do not copy it into more state with an effect. So:
//   remaining  -> derived during render (no effect, no extra state)
//   tab title  -> useEffect, because document.title lives OUTSIDE React
//   saved draft-> useEffect + localStorage, read back with a lazy initializer
const { useState, useEffect } = React;

const MAX_CHARS = 140;
const STORAGE_KEY = "week12-status-draft";
const ORIGINAL_TITLE = document.title;

function CharacterCount() {
  // Lazy initializer: localStorage is read ONCE, on the first render only
  const [text, setText] = useState(() => localStorage.getItem(STORAGE_KEY) || "");

  // Derived values: plain calculations, recomputed on every render
  const count = text.length;
  const remaining = MAX_CHARS - count;
  const level = remaining < 0 ? "over" : remaining <= 20 ? "near" : "ok";

  // Effect 1: keep the browser tab title in sync with the count
  useEffect(() => {
    document.title = count === 0 ? ORIGINAL_TITLE : `(${count}/${MAX_CHARS}) Live Character Count`;
  }, [count]);

  // Restore the original title when the component unmounts
  useEffect(() => {
    return () => { document.title = ORIGINAL_TITLE; };
  }, []);

  // Effect 2: save the draft whenever the text changes
  useEffect(() => {
    if (text === "") localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, text);
  }, [text]);

  return (
    <div className="panel char-count">
      <label htmlFor="status" className="field-label">What are you working on?</label>
      <input
        id="status"
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="e.g. Finishing the Week 12 weather dashboard"
        aria-describedby="status-count"
        autoComplete="off"
      />

      <div className="count-row">
        <p id="status-count" className={`counter ${level}`} aria-live="polite">
          {remaining >= 0
            ? `${remaining} character${remaining === 1 ? "" : "s"} left`
            : `${-remaining} character${remaining === -1 ? "" : "s"} over`}
        </p>
        <p className="tally">{count} / {MAX_CHARS}</p>
      </div>

      <div className={`meter ${level}`} aria-hidden="true">
        <span style={{ width: Math.min(100, (count / MAX_CHARS) * 100) + "%" }} />
      </div>

      <p className="footnote">
        Your draft is saved in <code>localStorage</code>: refresh the page and it comes back. Watch the
        browser tab title change as you type.
      </p>

      <button className="btn ghost" onClick={() => setText("")} disabled={text === ""}>
        Clear draft
      </button>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<CharacterCount />);
