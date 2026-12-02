// Exercise 4: Course feedback form.
//   - Student Name (required) and Student ID (required, exactly 8 digits)
//   - Rating radio group (required): 5, 4 or 3 stars
//   - Topics Covered Well checkboxes (optional), stored as an array
//   - Comments textarea (max 300 chars) with a live character count
//   - validate() runs on submit; a valid submit shows "Thank you, <name>!"
//   - Bonus: the submit button stays disabled while any required field is empty
//
// Student ID uses type="text" + inputMode="numeric" instead of type="number":
// a number input drops leading zeros (e.g. 01234567) and accepts "e", "+", "-",
// so a text input checked against /^\d{8}$/ is the reliable way to validate it.
const EMPTY_FEEDBACK = { studentName: "", studentId: "", rating: "", topics: [], comments: "" };
const RATINGS = [
  { value: "5", stars: "⭐⭐⭐⭐⭐", label: "Excellent" },
  { value: "4", stars: "⭐⭐⭐⭐", label: "Good" },
  { value: "3", stars: "⭐⭐⭐", label: "Okay" },
];
const TOPICS = ["HTML", "CSS", "JavaScript", "Git", "React"];
const MAX_COMMENTS = 300;
const STUDENT_ID_PATTERN = /^\d{8}$/;

function validateFeedback(form) {
  const errors = {};
  if (!form.studentName.trim()) errors.studentName = "Student name is required";
  if (!form.studentId.trim()) errors.studentId = "Student ID is required";
  else if (!STUDENT_ID_PATTERN.test(form.studentId.trim())) errors.studentId = "Student ID must be exactly 8 digits, like 20261234";
  if (!form.rating) errors.rating = "Please choose a rating";
  if (form.comments.length > MAX_COMMENTS) errors.comments = `Comments must be ${MAX_COMMENTS} characters or fewer`;
  return errors;
}

function CourseFeedbackForm() {
  const [form, setForm] = React.useState(EMPTY_FEEDBACK);
  const [errors, setErrors] = React.useState({});
  const [sentName, setSentName] = React.useState("");
  const formRef = React.useRef(null);

  const clearError = (name) => {
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    if (sentName) setSentName("");
  };

  // Text inputs, textarea and radios all store a plain string under their name.
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    clearError(name);
  };

  // Checkboxes add or remove their value from the topics array.
  const handleTopicToggle = (e) => {
    const { value, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      topics: checked ? [...prev.topics, value] : prev.topics.filter((t) => t !== value),
    }));
    if (sentName) setSentName("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const found = validateFeedback(form);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      const first = ["studentName", "studentId", "rating", "comments"].find((key) => found[key]);
      const el = formRef.current.elements[first];
      // A radio group comes back as a RadioNodeList, so focus its first radio.
      (el instanceof RadioNodeList ? el[0] : el).focus();
      return;
    }

    console.log("Course feedback submitted:", { ...form, studentName: form.studentName.trim() });
    setSentName(form.studentName.trim());
    setForm(EMPTY_FEEDBACK);
    setErrors({});
  };

  const handleReset = () => {
    setForm(EMPTY_FEEDBACK);
    setErrors({});
    setSentName("");
  };

  // Bonus: required fields must all have something in them before submit is enabled.
  const requiredFilled = form.studentName.trim() !== "" && form.studentId.trim() !== "" && form.rating !== "";

  const charCount = form.comments.length;
  const countClass = charCount >= MAX_COMMENTS ? "count full" : charCount >= MAX_COMMENTS - 30 ? "count near" : "count";
  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <form ref={formRef} className="panel form-card" onSubmit={handleSubmit} noValidate>
      <div aria-live="polite">
        {sentName && (
          <p className="status-msg success thank-you">
            Thank you, {sentName}! Your feedback has been received.
          </p>
        )}
      </div>

      {errorCount > 0 && (
        <p className="status-msg error" role="alert">
          Please fix {errorCount} field{errorCount === 1 ? "" : "s"} below.
        </p>
      )}

      <Field
        id="studentName"
        name="studentName"
        label="Student Name"
        required
        autoComplete="name"
        value={form.studentName}
        onChange={handleChange}
        error={errors.studentName}
      />

      <Field
        id="studentId"
        name="studentId"
        label="Student ID"
        required
        inputMode="numeric"
        maxLength={8}
        placeholder="e.g. 20261234"
        hint="8 digits, numbers only."
        value={form.studentId}
        onChange={handleChange}
        error={errors.studentId}
      />

      <fieldset
        className="field choice-group"
        aria-invalid={errors.rating ? true : undefined}
        aria-describedby={errors.rating ? "rating-error" : undefined}
      >
        <legend className="field-label">
          Rating<span className="req" aria-hidden="true">*</span>
        </legend>
        <div className="choices">
          {RATINGS.map((r) => (
            <label key={r.value} className={`choice${form.rating === r.value ? " selected" : ""}`}>
              <input
                type="radio"
                name="rating"
                value={r.value}
                required
                checked={form.rating === r.value}
                onChange={handleChange}
              />
              <span className="stars" aria-hidden="true">{r.stars}</span>
              <span className="choice-text">{r.label} ({r.value} stars)</span>
            </label>
          ))}
        </div>
        {errors.rating && <p id="rating-error" className="field-error">{errors.rating}</p>}
      </fieldset>

      <fieldset className="field choice-group">
        <legend className="field-label">
          Topics Covered Well <span className="optional">(optional)</span>
        </legend>
        <div className="choices">
          {TOPICS.map((topic) => (
            <label key={topic} className={`choice${form.topics.includes(topic) ? " selected" : ""}`}>
              <input
                type="checkbox"
                name="topics"
                value={topic}
                checked={form.topics.includes(topic)}
                onChange={handleTopicToggle}
              />
              <span className="choice-text">{topic}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <Field
        as="textarea"
        id="comments"
        name="comments"
        label="Comments"
        rows={4}
        maxLength={MAX_COMMENTS}
        placeholder="What worked well? What could be better?"
        value={form.comments}
        onChange={handleChange}
        error={errors.comments}
        extra={
          <p className={countClass} aria-live="polite">
            {charCount} / {MAX_COMMENTS} characters
          </p>
        }
      />

      <div className="form-actions">
        <button type="submit" className="btn primary" disabled={!requiredFilled}>
          Submit feedback
        </button>
        <button type="button" className="btn ghost" onClick={handleReset}>
          Reset
        </button>
      </div>
      {!requiredFilled && (
        <p className="field-hint submit-hint">Fill in all fields marked * to enable Submit.</p>
      )}
    </form>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<CourseFeedbackForm />);
