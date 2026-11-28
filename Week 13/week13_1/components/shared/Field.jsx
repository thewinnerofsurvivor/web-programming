// Field: one accessible, controlled form field (slide 31).
//   <label htmlFor> matches the input id
//   aria-invalid marks a field with an error
//   aria-describedby links the input to its hint and its error message
//   aria-required + a visible * (not colour alone)
//
// `as` picks the element: "input" (default), "textarea" or "select".
// Everything else (name, value, onChange, onBlur, type, ...) is passed through,
// so the field stays fully controlled by its parent.
function Field({ id, label, error, hint, required = false, as = "input", children, extra, ...inputProps }) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  const shared = {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    "aria-required": required || undefined,
    ...inputProps,
  };

  let control;
  if (as === "textarea") control = <textarea {...shared} />;
  else if (as === "select") control = <select {...shared}>{children}</select>;
  else control = <input {...shared} />;

  return (
    <div className="field">
      <label htmlFor={id} className="field-label">
        {label}
        {required && <span className="req" aria-hidden="true">*</span>}
      </label>
      {control}
      {hint && <span id={hintId} className="field-hint">{hint}</span>}
      {extra}
      {error && <p id={errorId} className="field-error">{error}</p>}
    </div>
  );
}
