// ProfileEditor: the Week 13 Monday homework (slide 37).
//
// Controlled: name, studentId, major (select), year (radios), bio (textarea),
//             all in ONE form object updated by ONE handleChange.
// Uncontrolled: the photo file input (see PhotoInput, read via a ref).
// Derived:   errors, the bio counter and the Save button's state.
const EMPTY_PROFILE = { name: "", studentId: "", major: "", year: "", bio: "" };

function ProfileEditor() {
  const [form, setForm] = React.useState(EMPTY_PROFILE);
  const [photo, setPhoto] = React.useState(null);   // { name, size, type, dataUrl }
  const [skills, setSkills] = React.useState([]);
  const [touched, setTouched] = React.useState({});
  const [status, setStatus] = React.useState("idle"); // idle | saving | saved | error
  const [saved, setSaved] = React.useState(null);     // snapshot shown in the preview

  const formRef = React.useRef(null);
  const saveTimer = React.useRef(null);
  React.useEffect(() => () => clearTimeout(saveTimer.current), []); // cleanup on unmount

  // One handler for every controlled field (slide 13)
  function handleChange(e) {
    const { name } = e.target;
    let { value } = e.target;
    // Transform live (slide 4): the ID field keeps digits only, max 10
    if (name === "studentId") value = value.replace(/\D/g, "").slice(0, 10);
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status === "error" || status === "saved") setStatus("idle");
  }

  function handleBlur(e) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  }

  function handlePhoto(next) {
    setPhoto(next);
    setTouched((prev) => ({ ...prev, photo: true }));
  }

  const errors = validateProfile(form, photo);
  const errorKeys = Object.keys(errors);
  const show = (key) => (touched[key] ? errors[key] : undefined);

  const bioLength = form.bio.length;
  const bioLevel = bioLength >= BIO_LIMIT ? "over" : bioLength >= BIO_LIMIT - 20 ? "near" : "ok";

  function handleSubmit(e) {
    e.preventDefault(); // keep the page (and our state) alive
    if (status === "saving") return;

    // Reveal every error at once
    setTouched({ name: true, studentId: true, major: true, year: true, bio: true, photo: true });

    if (errorKeys.length > 0) {
      setStatus("error");
      // Move focus to the first field that needs fixing
      const first = formRef.current.querySelector(`[name="${errorKeys[0]}"]`);
      first?.focus();
      return;
    }

    // Pretend to send it to a server, so the loading / disabled state is visible
    setStatus("saving");
    saveTimer.current = setTimeout(() => {
      setSaved({
        ...form,
        name: form.name.trim(),
        bio: form.bio.trim(),
        photo,
        skills,
        savedAt: new Date(),
      });
      setStatus("saved");
    }, 700);
  }

  function resetForm() {
    setForm(EMPTY_PROFILE);
    setPhoto(null);
    setSkills([]);
    setTouched({});
    setStatus("idle");
    const fileInput = formRef.current.querySelector('input[type="file"]');
    if (fileInput) fileInput.value = "";
  }

  return (
    <div className="editor-layout">
      <form ref={formRef} className="panel editor" onSubmit={handleSubmit} noValidate>
        <h2>Edit profile</h2>
        <p className="field-hint form-note">Fields marked <span className="req">*</span> are required.</p>

        <Field
          id="name" name="name" label="Full name" required
          value={form.name} onChange={handleChange} onBlur={handleBlur}
          error={show("name")} autoComplete="name" placeholder="Kim Minho"
        />

        <Field
          id="studentId" name="studentId" label="Student ID" required
          value={form.studentId} onChange={handleChange} onBlur={handleBlur}
          error={show("studentId")} inputMode="numeric" placeholder="2024123456"
          hint={`Exactly 10 digits · ${form.studentId.length}/10`}
        />

        <Field
          as="select" id="major" name="major" label="Major" required
          value={form.major} onChange={handleChange} onBlur={handleBlur} error={show("major")}
        >
          <option value="" disabled>Choose a major…</option>
          {MAJORS.map((m) => <option key={m} value={m}>{m}</option>)}
        </Field>

        <fieldset
          className="field"
          aria-describedby={show("year") ? "year-error" : undefined}
        >
          <legend className="field-label">Year<span className="req" aria-hidden="true">*</span></legend>
          <div className="choices">
            {YEARS.map((y) => (
              <label key={y} className="choice">
                <input
                  type="radio" name="year" value={y}
                  checked={form.year === y}
                  onChange={handleChange} onBlur={handleBlur}
                />
                Year {y}
              </label>
            ))}
          </div>
          {show("year") && <p id="year-error" className="field-error">{show("year")}</p>}
        </fieldset>

        <Field
          as="textarea" id="bio" name="bio" label="Bio" required rows={5}
          value={form.bio} onChange={handleChange} onBlur={handleBlur} error={show("bio")}
          placeholder="A few sentences about you, your interests and what you are learning."
          extra={
            <p className={`bio-counter ${bioLevel}`} aria-live="polite">
              {bioLength} / {BIO_LIMIT}
              {bioLevel === "near" && " · almost at the limit"}
              {bioLevel === "over" && " · too long"}
            </p>
          }
        />

        <PhotoInput photo={photo} onSelect={handlePhoto} onBlur={handleBlur} error={show("photo")} />

        <SkillsInput skills={skills} onChange={setSkills} />

        <div className="form-actions">
          <button type="button" className="btn ghost" onClick={resetForm} disabled={status === "saving"}>
            Reset
          </button>
          <button type="submit" className="btn primary push" disabled={status === "saving"}>
            {status === "saving" ? "Saving…" : "Save profile"}
          </button>
        </div>

        <div aria-live="polite">
          {status === "error" && (
            <p className="status-msg error">
              Please fix {errorKeys.length} field{errorKeys.length === 1 ? "" : "s"} before saving.
            </p>
          )}
          {status === "saved" && (
            <p className="status-msg success">Profile saved. Your preview card is ready.</p>
          )}
        </div>
      </form>

      <aside className="preview-col" aria-labelledby="preview-title">
        <h2 id="preview-title" className="preview-heading">Profile preview</h2>
        {saved ? (
          <>
            <ProfilePreview profile={saved} />
            <p className="field-hint saved-at">
              Saved at {saved.savedAt.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}.
              Edit the form and save again to update it.
            </p>
          </>
        ) : (
          <p className="preview-empty">Fill in the form and press <strong>Save profile</strong> to see your card here.</p>
        )}
      </aside>
    </div>
  );
}
