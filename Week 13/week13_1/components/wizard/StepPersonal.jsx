// Step 1: personal info. Controlled fields; one shared onChange / onBlur.
function StepPersonal({ form, errors, onChange, onBlur }) {
  return (
    <>
      <Field
        id="reg-name"
        name="name"
        label="Full name"
        required
        value={form.name}
        onChange={onChange}
        onBlur={onBlur}
        error={errors.name}
        autoComplete="name"
        placeholder="Kim Minho"
      />
      <Field
        id="reg-email"
        name="email"
        type="email"
        label="Email"
        required
        value={form.email}
        onChange={onChange}
        onBlur={onBlur}
        error={errors.email}
        autoComplete="email"
        placeholder="kim@uni.kr"
      />
    </>
  );
}
