// Exercise 2: Contact form with validation.
//   - Name, Email, Message, all controlled by one `form` object
//   - one handleChange using [e.target.name]
//   - validate() runs on submit and returns an errors object
//   - each error shows next to its field and clears as the user types
//   - a valid submit shows "Thank you" and resets the form
//
// The name is copied into `sentName` before the reset, so the thank-you
// message still has it after `form` is emptied.
const EMPTY_CONTACT = { name: "", email: "", message: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateContact(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Name is required";
  if (!form.email.trim()) errors.email = "Email is required";
  else if (!EMAIL_PATTERN.test(form.email.trim())) errors.email = "Enter a valid email, like name@example.com";
  if (!form.message.trim()) errors.message = "Message is required";
  else if (form.message.trim().length < 10) errors.message = "Message should be at least 10 characters";
  return errors;
}

function ContactForm() {
  const [form, setForm] = React.useState(EMPTY_CONTACT);
  const [errors, setErrors] = React.useState({});
  const [sentName, setSentName] = React.useState("");
  const formRef = React.useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear this field's error as soon as the user fixes it.
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    if (sentName) setSentName("");
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // stop the page reload, or React state is lost

    const found = validateContact(form);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      // Move focus to the first field that needs fixing.
      const first = Object.keys(EMPTY_CONTACT).find((key) => found[key]);
      formRef.current.elements[first].focus();
      return;
    }

    console.log("Contact form sent:", form);
    setSentName(form.name.trim());
    setForm(EMPTY_CONTACT);
    setErrors({});
  };

  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <form ref={formRef} className="panel form-card" onSubmit={handleSubmit} noValidate>
      <div aria-live="polite">
        {sentName && (
          <p className="status-msg success thank-you">
            Thank you, {sentName}! We'll be in touch.
          </p>
        )}
      </div>

      {errorCount > 0 && (
        <p className="status-msg error" role="alert">
          Please fix {errorCount} field{errorCount === 1 ? "" : "s"} below.
        </p>
      )}

      <Field
        id="name"
        name="name"
        label="Name"
        required
        autoComplete="name"
        value={form.name}
        onChange={handleChange}
        error={errors.name}
      />
      <Field
        id="email"
        name="email"
        type="email"
        label="Email"
        required
        autoComplete="email"
        value={form.email}
        onChange={handleChange}
        error={errors.email}
      />
      <Field
        as="textarea"
        id="message"
        name="message"
        label="Message"
        required
        rows={4}
        hint="At least 10 characters."
        value={form.message}
        onChange={handleChange}
        error={errors.message}
      />

      <div className="form-actions">
        <button type="submit" className="btn primary">Send message</button>
        <button
          type="button"
          className="btn ghost"
          onClick={() => { setForm(EMPTY_CONTACT); setErrors({}); setSentName(""); }}
        >
          Reset
        </button>
      </div>
    </form>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<ContactForm />);
