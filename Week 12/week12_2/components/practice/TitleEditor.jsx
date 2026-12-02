// Exercise 1: Page title sync.
//   - one state variable, text, holds what is typed (controlled input)
//   - useEffect copies it into document.title; dependency array [text]
//     means the effect re-runs on every keystroke
//   - the cleanup puts the default title back. It runs before every re-run
//     and once more when the component unmounts.
//
// The study guide resets the title to "WebPro". Here the page's own title is
// used as the default, so the browser tab goes back to how it started.
// The Show / Remove button in TitleSyncDemo unmounts the editor so you can
// watch the cleanup restore the tab title.
const DEFAULT_TITLE = document.title;

function TitleEditor() {
  const [text, setText] = React.useState("");

  React.useEffect(() => {
    document.title = text || DEFAULT_TITLE;
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [text]);

  return (
    <div className="field">
      <label htmlFor="title-input" className="field-label">Tab title</label>
      <input
        id="title-input"
        className="text-input"
        type="text"
        placeholder="Type to change tab title…"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <p className="hint">
        Look at the browser tab: it now reads <strong>{text || DEFAULT_TITLE}</strong>
      </p>
    </div>
  );
}

function TitleSyncDemo() {
  const [showEditor, setShowEditor] = React.useState(true);

  return (
    <div className="panel title-card">
      {showEditor ? (
        <TitleEditor />
      ) : (
        <p className="hint">
          Editor removed. The cleanup ran and the tab title is back to the default.
        </p>
      )}
      <button
        type="button"
        className="btn ghost"
        onClick={() => setShowEditor((prev) => !prev)}
      >
        {showEditor ? "Remove editor (unmount)" : "Show editor again"}
      </button>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<TitleSyncDemo />);
