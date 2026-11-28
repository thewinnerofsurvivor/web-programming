// RegistrationWizard: the Week 13 Monday code challenge (slide 29).
//
// ONE form object holds every field of every step, so going back with
// "Previous" never loses what was typed: the step components only show a
// slice of it. One handleChange serves every input via e.target.name.
//
// Errors are DERIVED from the form on each render (validateStep). They are
// only *shown* for fields the user has left (onBlur = "touched"), so nobody
// sees red before they have had a chance to type.
const TOTAL_STEPS = 3;
const STEP_TITLES = ["Personal info", "Account setup", "Preferences"];

const EMPTY_FORM = {
  name: "",
  email: "",
  username: "",
  password: "",
  confirmPassword: "",
  role: "student",
  newsletter: false,
};

function RegistrationWizard() {
  const [step, setStep] = React.useState(1);
  const [form, setForm] = React.useState(EMPTY_FORM);
  const [touched, setTouched] = React.useState({});
  const [submitted, setSubmitted] = React.useState(null);

  // Move keyboard / screen-reader focus to the step heading when the step changes
  const headingRef = React.useRef(null);
  const firstRender = React.useRef(true);
  React.useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    headingRef.current?.focus();
  }, [step, submitted]);

  // One handler for ALL fields (slide 13): computed key [name]
  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  }

  // Validate on blur too (slide 34): mark the field as touched
  function handleBlur(e) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  }

  const errors = validateStep(step, form);
  const stepValid = Object.keys(errors).length === 0;

  // Only show errors for fields the user has visited
  const shownErrors = {};
  for (const key of Object.keys(errors)) {
    if (touched[key]) shownErrors[key] = errors[key];
  }
  const hiddenProblems = Object.keys(errors).length - Object.keys(shownErrors).length;

  function goTo(nextStep) {
    setStep(nextStep);
  }

  function handleSubmit(e) {
    e.preventDefault(); // no page reload
    if (!stepValid) {
      // Enter pressed on an invalid step: reveal every error on it
      const all = {};
      STEP_FIELDS[step].forEach((f) => (all[f] = true));
      setTouched((prev) => ({ ...prev, ...all }));
      return;
    }
    if (step < TOTAL_STEPS) {
      goTo(step + 1);
      return;
    }
    // Final step: the challenge asks for console.log(fullFormObject)
    const fullFormObject = { ...form, name: form.name.trim(), email: form.email.trim() };
    console.log(fullFormObject);
    setSubmitted(fullFormObject);
  }

  function startOver() {
    setForm(EMPTY_FORM);
    setTouched({});
    setStep(1);
    setSubmitted(null);
  }

  if (submitted) {
    return (
      <div className="panel form-card done">
        <h2 ref={headingRef} tabIndex="-1">Welcome aboard, {submitted.name.split(" ")[0]}! 🎉</h2>
        <p>
          Your account <strong>@{submitted.username}</strong> was created as a{" "}
          <strong>{ROLES.find((r) => r.value === submitted.role).label}</strong>.
          {submitted.newsletter ? " You're subscribed to the newsletter." : ""}
        </p>
        <p className="field-hint">
          Open the browser console (F12) to see the full form object that was logged.
        </p>
        <button className="btn primary" onClick={startOver}>Register another person</button>
      </div>
    );
  }

  return (
    <form className="panel form-card" onSubmit={handleSubmit} noValidate>
      <StepIndicator step={step} total={TOTAL_STEPS} titles={STEP_TITLES} />

      <h2 className="step-title" ref={headingRef} tabIndex="-1">
        {STEP_TITLES[step - 1]}
      </h2>

      {step === 1 && <StepPersonal form={form} errors={shownErrors} onChange={handleChange} onBlur={handleBlur} />}
      {step === 2 && <StepAccount form={form} errors={shownErrors} onChange={handleChange} onBlur={handleBlur} />}
      {step === 3 && <StepPreferences form={form} errors={shownErrors} onChange={handleChange} onEditStep={goTo} />}

      <div className="form-actions">
        {step > 1 && (
          <button type="button" className="btn" onClick={() => goTo(step - 1)}>
            Previous
          </button>
        )}
        <button type="submit" className="btn primary push" disabled={!stepValid}>
          {step < TOTAL_STEPS ? "Next" : "Create account"}
        </button>
      </div>

      {!stepValid && hiddenProblems > 0 && (
        <p className="field-hint next-hint">
          Fill in every required field to continue ({Object.keys(errors).length} left).
        </p>
      )}
    </form>
  );
}
