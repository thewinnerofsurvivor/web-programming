// ProfilePreview: the card shown after a successful save. Pure display.
function ProfilePreview({ profile }) {
  return (
    <article className="preview-card" aria-labelledby="preview-name">
      <div className="preview-top">
        <div className="avatar">
          {profile.photo?.dataUrl
            ? <img src={profile.photo.dataUrl} alt={`Photo of ${profile.name}`} />
            : <span aria-hidden="true">{initialsOf(profile.name)}</span>}
        </div>
        <div>
          <h3 id="preview-name">{profile.name}</h3>
          <p className="preview-meta">ID {profile.studentId} · Year {profile.year}</p>
          <p className="preview-major">{profile.major}</p>
        </div>
      </div>

      <p className="preview-bio">{profile.bio}</p>
      <p className="preview-count">bio: {profile.bio.length} / {BIO_LIMIT}</p>

      {profile.skills.length > 0 && (
        <ul className="preview-skills" aria-label="Skills">
          {profile.skills.map((s) => <li key={s}>[{s}]</li>)}
        </ul>
      )}
    </article>
  );
}
