// WordCounter: slide 37 practice, "add a live word count to a textarea".
//
// Only ONE piece of state: the text. Everything else (words, characters,
// reading time, limit) is derived from it on each render, so it can never
// disagree with what is in the box.
const { useState } = React;

const WORD_LIMIT = 150;
const WORDS_PER_MINUTE = 200;

function countWords(text) {
  const trimmed = text.trim();
  return trimmed === "" ? 0 : trimmed.split(/\s+/).length;
}

function WordCounter() {
  const [text, setText] = useState("");

  const words = countWords(text);
  const characters = text.length;
  const minutes = Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
  const over = words > WORD_LIMIT;
  const percent = Math.min(100, (words / WORD_LIMIT) * 100);

  return (
    <div className="panel word-counter">
      <label htmlFor="essay" className="field-label">
        Short bio <span>(aim for {WORD_LIMIT} words or fewer)</span>
      </label>
      <textarea
        id="essay"
        rows="8"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Start typing and watch the numbers update…"
        aria-describedby="word-stats"
      />

      <div className={over ? "meter over" : "meter"} aria-hidden="true">
        <span style={{ width: percent + "%" }} />
      </div>

      <dl className="stats" id="word-stats" aria-live="polite">
        <div>
          <dt>Words</dt>
          <dd className={over ? "over" : ""}>
            {words} / {WORD_LIMIT}
          </dd>
        </div>
        <div>
          <dt>Characters</dt>
          <dd>{characters}</dd>
        </div>
        <div>
          <dt>Reading time</dt>
          <dd>{words === 0 ? "–" : `~${minutes} min`}</dd>
        </div>
      </dl>

      {over && (
        <p className="warning" role="status">
          {words - WORD_LIMIT} word{words - WORD_LIMIT === 1 ? "" : "s"} over the limit.
        </p>
      )}

      <button className="btn ghost" onClick={() => setText("")} disabled={text === ""}>
        Clear
      </button>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<WordCounter />);
