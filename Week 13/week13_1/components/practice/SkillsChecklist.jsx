// Exercise 3: Skills checklist with counter.
//   - six checkboxes, each controlled with checked={selected.includes(skill)}
//   - e.target.checked tells toggle() whether to add or remove the skill
//   - live "Selected: n / 3" count
//   - a warning appears when more than 3 are selected
const SKILLS = ["HTML", "CSS", "JavaScript", "React", "Node.js", "Python"];
const SKILL_LIMIT = 3;

function SkillsChecklist() {
  const [selected, setSelected] = React.useState([]);

  const toggle = (skill, checked) => {
    setSelected((prev) =>
      checked ? [...prev, skill] : prev.filter((s) => s !== skill)
    );
  };

  const over = selected.length > SKILL_LIMIT;
  const status = over ? "over" : selected.length === SKILL_LIMIT ? "full" : "ok";

  return (
    <div className="panel form-card">
      <fieldset className="field">
        <legend className="field-label">Pick your top skills (at most {SKILL_LIMIT})</legend>
        <div className="skill-grid">
          {SKILLS.map((skill) => (
            <label key={skill} className="choice skill">
              <input
                type="checkbox"
                checked={selected.includes(skill)}
                onChange={(e) => toggle(skill, e.target.checked)}
              />
              {skill}
            </label>
          ))}
        </div>
      </fieldset>

      <div className={`skill-counter ${status}`}>
        <p className="skill-count" aria-live="polite">
          Selected: <strong>{selected.length}</strong> / {SKILL_LIMIT}
        </p>
        <ol className="slots" aria-hidden="true">
          {Array.from({ length: Math.max(SKILL_LIMIT, selected.length) }, (_, i) => (
            <li key={i} className={i < selected.length ? (i >= SKILL_LIMIT ? "extra" : "filled") : ""} />
          ))}
        </ol>
      </div>

      {over && (
        <p className="status-msg error" role="alert">
          Please select at most {SKILL_LIMIT} skills. Untick {selected.length - SKILL_LIMIT} to continue.
        </p>
      )}

      {selected.length > 0 && (
        <div className="picked">
          <p className="field-hint">Your picks, in the order you chose them:</p>
          <ul className="picked-list">
            {selected.map((skill, i) => (
              <li key={skill} className={i >= SKILL_LIMIT ? "extra" : ""}>{skill}</li>
            ))}
          </ul>
          <div className="form-actions">
            <button type="button" className="btn ghost" onClick={() => setSelected([])}>Clear all</button>
          </div>
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<SkillsChecklist />);
