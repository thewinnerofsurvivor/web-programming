// Step 2: account setup.
function StepAccount({ form, errors, onChange, onBlur }) {
  const passwordsMatch =
    form.confirmPassword !== "" && form.confirmPassword === form.password && !errors.confirmPassword;

  return (
    <>
      <Field
        id="reg-username"
        name="username"
        label="Username"
        required
        value={form.username}
        onChange={onChange}
        onBlur={onBlur}
        error={errors.username}
        hint="At least 3 characters, no spaces."
        autoComplete="username"
        spellCheck="false"
      />
      <Field
        id="reg-password"
        name="password"
        type="password"
        label="Password"
        required
        value={form.password}
        onChange={onChange}
        onBlur={onBlur}
        error={errors.password}
        hint={`At least 8 characters (${form.password.length} so far).`}
        autoComplete="new-password"
      />
      <Field
        id="reg-confirm"
        name="confirmPassword"
        type="password"
        label="Confirm password"
        required
        value={form.confirmPassword}
        onChange={onChange}
        onBlur={onBlur}
        error={errors.confirmPassword}
        autoComplete="new-password"
        extra={passwordsMatch && <p className="field-ok">✓ Passwords match</p>}
      />
    </>
  );
}
