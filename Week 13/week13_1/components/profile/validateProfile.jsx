// Profile rules and validation. validateProfile returns an errors object;
// keys are added in the same order the fields appear on screen, so the first
// key is the first field to fix.
const MAJORS = [
  "Computer Engineering",
  "Computer Science",
  "Software Engineering",
  "Electrical Engineering",
  "Data Science",
  "Industrial Design",
  "Business Administration",
];

const YEARS = ["1", "2", "3", "4"];
const BIO_LIMIT = 200;              // bio must be UNDER 200 characters
const MAX_PHOTO_BYTES = 2 * 1024 * 1024;
const MAX_SKILLS = 8;

function validateProfile(form, photo) {
  const errs = {};

  if (form.name.trim() === "") errs.name = "Name is required.";
  else if (form.name.trim().length < 2) errs.name = "Name must be at least 2 characters.";

  if (form.studentId === "") errs.studentId = "Student ID is required.";
  else if (!/^\d{10}$/.test(form.studentId))
    errs.studentId = `Student ID must be exactly 10 digits (${form.studentId.length} entered).`;

  if (!MAJORS.includes(form.major)) errs.major = "Choose your major.";

  if (!YEARS.includes(form.year)) errs.year = "Choose your year.";

  if (form.bio.trim() === "") errs.bio = "Bio is required.";
  else if (form.bio.length >= BIO_LIMIT)
    errs.bio = `Bio must be under ${BIO_LIMIT} characters (currently ${form.bio.length}).`;

  if (!photo) errs.photo = "Choose a profile photo.";
  else if (!photo.type.startsWith("image/")) errs.photo = "The photo must be an image file (JPG, PNG, GIF or WebP).";
  else if (photo.size > MAX_PHOTO_BYTES) errs.photo = "The photo must be 2 MB or smaller.";

  return errs;
}

// "Kim Minho" -> "KM"
function initialsOf(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}
