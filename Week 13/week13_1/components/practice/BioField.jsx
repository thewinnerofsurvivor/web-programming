// Exercise 1: Live character counter.
//   - controlled <textarea> (value + onChange)
//   - live "X / 200" count under it
//   - the textarea is disabled once the limit is reached
//
// Disabling a box locks the user out, so two buttons let them back in:
// "Delete last word" and "Clear". useRef puts the cursor back in the
// textarea once it is enabled again (a disabled element cannot take focus,
// so the focus waits for the re-render in useEffect).
const BIO_MAX = 200;

function BioField() {
  const [bio, setBio] = React.useState("");
  const textareaRef = React.useRef(null);
  const refocus = React.useRef(false);

  const remaining = BIO_MAX - bio.length;
  const atLimit = remaining <= 0;
  const level = atLimit ? "full" : remaining < 20 ? "near" : "ok";
  const percent = Math.min(100, (bio.length / BIO_MAX) * 100);

  React.useEffect(() => {
    if (!atLimit && refocus.current) {
      refocus.current = false;
      const el = textareaRef.current;
      el.focus();
      el.setSelectionRange(el.value.length, el.value.length);
    }
  }, [atLimit]);

  // slice() also guards a paste that would jump past the limit.
  const handleChange = (e) => setBio(e.target.value.slice(0, BIO_MAX));

  const deleteLastWord = () => {
    refocus.current = true;
    setBio((prev) => prev.replace(/\s*\S+\s*$/, ""));
  };

  const clear = () => {
    refocus.current = true;
    setBio("");
  };

  return (
    <div className="panel form-card">
      <div className="field">
        <label htmlFor="bio" className="field-label">Short bio</label>
        <span id="bio-hint" className="field-hint">Up to {BIO_MAX} characters. The box locks when it is full.</span>
        <textarea
          id="bio"
          ref={textareaRef}
          rows={6}
          value={bio}
          onChange={handleChange}
          disabled={atLimit}
          aria-describedby="bio-hint bio-count"
          placeholder="Tell us about yourself..."
        />

        <div className={`meter ${level}`} aria-hidden="true">
          <span style={{ width: `${percent}%` }} />
        </div>

        <div className="count-row">
          <p id="bio-count" className={`count ${level}`}>
            {bio.length} / {BIO_MAX}
          </p>
          <p className="remaining">
            {atLimit ? "No characters left" : `${remaining} character${remaining === 1 ? "" : "s"} left`}
          </p>
        </div>
      </div>

      <div aria-live="polite">
        {atLimit && (
          <div className="status-msg error limit-msg">
            <span>Limit reached. The bio is locked at {BIO_MAX} characters.</span>
            <div className="form-actions">
              <button type="button" className="btn" onClick={deleteLastWord}>Delete last word</button>
              <button type="button" className="btn ghost" onClick={clear}>Clear</button>
            </div>
          </div>
        )}
      </div>

      {!atLimit && bio.length > 0 && (
        <div className="form-actions">
          <button type="button" className="btn ghost" onClick={clear}>Clear</button>
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<BioField />);
