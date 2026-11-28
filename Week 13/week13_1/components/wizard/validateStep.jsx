// validateStep: returns an errors object for ONE step of the wizard.
// An empty object means the step is valid (slide 21's pattern).
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Which fields belong to which step (used to mark a step's fields as touched)
const STEP_FIELDS = {
  1: ["name", "email"],
  2: ["username", "password", "confirmPassword"],
  3: ["role"],
};

const ROLES = [
  { value: "student", label: "Student" },
  { value: "ta", label: "TA" },
  { value: "instructor", label: "Instructor" },
];

function validateStep(step, form) {
  const errs = {};

  if (step === 1) {
    if (form.name.trim().length === 0) errs.name = "Name is required.";
    else if (form.name.trim().length < 2) errs.name = "Name must be at least 2 characters.";

    if (form.email.trim() === "") errs.email = "Email is required.";
    else if (!EMAIL_RE.test(form.email.trim())) errs.email = "Enter a valid email address, like kim@uni.kr.";
  }

  if (step === 2) {
    if (form.username.length < 3) errs.username = "Username must be at least 3 characters.";
    else if (/\s/.test(form.username)) errs.username = "Username cannot contain spaces.";

    if (form.password.length < 8) errs.password = "Password must be at least 8 characters.";

    if (form.confirmPassword === "") errs.confirmPassword = "Type your password again.";
    else if (form.confirmPassword !== form.password) errs.confirmPassword = "Passwords do not match.";
  }

  if (step === 3) {
    if (!ROLES.some((r) => r.value === form.role)) errs.role = "Choose a role.";
  }

  return errs;
}
