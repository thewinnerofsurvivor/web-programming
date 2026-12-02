// Exercise 1: ProfileCard component.
//   - props: name, role, email, and an optional avatarUrl
//   - avatarUrl gets a default value in the destructuring, so the card
//     still shows a picture when the parent leaves it out
//   - the email becomes a mailto: link with a template literal
//
// The study guide's default (via.placeholder.com) no longer works, so the
// default here is a local placeholder image.
const DEFAULT_AVATAR = "images/avatar-placeholder.svg";

function ProfileCard({ name, role, email, avatarUrl = DEFAULT_AVATAR }) {
  return (
    <article className="panel profile-card">
      <img className="avatar" src={avatarUrl} alt={name} width="80" height="80" />
      <h2 className="profile-name">{name}</h2>
      <p className="profile-role">{role}</p>
      <a className="profile-email" href={`mailto:${email}`}>{email}</a>
    </article>
  );
}

// No avatarUrl is passed, so the default placeholder is used
ReactDOM.createRoot(document.getElementById("root")).render(
  <ProfileCard
    name="Dr. Toshpulatov"
    role="Professor"
    email="muhiddin@gachon.ac.kr"
  />
);
