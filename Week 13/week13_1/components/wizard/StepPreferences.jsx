// Step 3: preferences (radio + checkbox) and a read-only review of everything.
function StepPreferences({ form, errors, onChange, onEditStep }) {
  const roleLabel = ROLES.find((r) => r.value === form.role)?.label ?? "None";

  return (
    <>
      <fieldset className="field" aria-describedby={errors.role ? "reg-role-error" : undefined}>
        <legend className="field-label">
          Role<span className="req" aria-hidden="true">*</span>
        </legend>
        <div className="choices">
          {ROLES.map((role) => (
            <label key={role.value} className="choice">
              {/* Radios are controlled with `checked`, not `value` */}
              <input
                type="radio"
                name="role"
                value={role.value}
                checked={form.role === role.value}
                onChange={onChange}
              />
              {role.label}
            </label>
          ))}
        </div>
        {errors.role && <p id="reg-role-error" className="field-error">{errors.role}</p>}
      </fieldset>

      <div className="field">
        <label className="check">
          <input type="checkbox" name="newsletter" checked={form.newsletter} onChange={onChange} />
          Subscribe to the course newsletter
        </label>
      </div>

      <section className="review" aria-labelledby="review-title">
        <h3 id="review-title">Review your details</h3>
        <dl>
          <div><dt>Name</dt><dd>{form.name.trim()}</dd></div>
          <div><dt>Email</dt><dd>{form.email.trim()}</dd></div>
          <div><dt>Username</dt><dd>{form.username}</dd></div>
          <div><dt>Password</dt><dd aria-label={`${form.password.length} characters, hidden`}>{"•".repeat(form.password.length)}</dd></div>
          <div><dt>Role</dt><dd>{roleLabel}</dd></div>
          <div><dt>Newsletter</dt><dd>{form.newsletter ? "Yes" : "No"}</dd></div>
        </dl>
        <p className="review-edit">
          Something wrong?{" "}
          <button type="button" className="link-btn" onClick={() => onEditStep(1)}>Edit personal info</button>
          {" · "}
          <button type="button" className="link-btn" onClick={() => onEditStep(2)}>Edit account</button>
        </p>
      </section>
    </>
  );
}
