// SkillsInput (stretch goal): type a skill, press Enter to add it as a tag,
// click × to remove it. Backspace in an empty box removes the last tag.
// The draft text is local state; the tags array belongs to the parent.
function SkillsInput({ skills, onChange }) {
  const [draft, setDraft] = React.useState("");
  const [note, setNote] = React.useState("");

  function addSkill() {
    const skill = draft.trim().toLowerCase().replace(/\s+/g, "-");
    if (!skill) return;
    if (skills.includes(skill)) { setNote(`"${skill}" is already added.`); return; }
    if (skills.length >= MAX_SKILLS) { setNote(`You can add up to ${MAX_SKILLS} skills.`); return; }
    onChange([...skills, skill]); // new array, never push()
    setDraft("");
    setNote("");
  }

  function removeSkill(skill) {
    onChange(skills.filter((s) => s !== skill));
    setNote(`Removed "${skill}".`);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault(); // Enter must NOT submit the whole form here
      addSkill();
    } else if (e.key === "Backspace" && draft === "" && skills.length > 0) {
      removeSkill(skills[skills.length - 1]);
    }
  }

  return (
    <div className="field">
      <label htmlFor="skill-draft" className="field-label">
        Skills <span className="field-hint">(optional)</span>
      </label>

      <div className="tags-box">
        <ul className="tags" aria-label="Added skills">
          {skills.map((skill) => (
            <li key={skill} className="tag">
              {skill}
              <button type="button" onClick={() => removeSkill(skill)} aria-label={`Remove ${skill}`}>
                ×
              </button>
            </li>
          ))}
        </ul>
        <input
          id="skill-draft"
          className="tag-input"
          value={draft}
          onChange={(e) => { setDraft(e.target.value); setNote(""); }}
          onKeyDown={handleKeyDown}
          placeholder={skills.length ? "Add another…" : "e.g. react, then Enter"}
          aria-describedby="skills-hint"
          autoComplete="off"
        />
      </div>

      <span id="skills-hint" className="field-hint">
        Press Enter to add · {skills.length}/{MAX_SKILLS}
      </span>
      <p className="field-hint skills-note" aria-live="polite">{note}</p>
    </div>
  );
}
