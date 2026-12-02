// UserCard: shows one GitHub profile. Pure: props in, JSX out. No effects.
function UserCard({ user }) {
  return (
    <article className="user-card">
      <img
        className="avatar"
        src={user.avatar_url}
        alt={`${user.login}'s avatar`}
        width="96"
        height="96"
      />
      <div className="user-info">
        <h2>{user.name || user.login}</h2>
        <p className="login">@{user.login}</p>
        <p className="bio">{user.bio || "This user has not written a bio."}</p>

        <dl className="user-stats">
          <div>
            <dt>Followers</dt>
            <dd>{user.followers.toLocaleString()}</dd>
          </div>
          <div>
            <dt>Public repos</dt>
            <dd>{user.public_repos.toLocaleString()}</dd>
          </div>
        </dl>

        <a className="btn ghost profile-link" href={user.html_url} target="_blank" rel="noopener noreferrer">
          View on GitHub &#8599;
        </a>
      </div>
    </article>
  );
}
