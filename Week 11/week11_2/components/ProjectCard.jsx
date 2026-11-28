// ProjectCard: shows one project. It only reads its props.
//
// Props
//   title       (string)
//   description (string)
//   tech        (string[]) tech stack, one chip each
//   github      (string)   repository link
//   demo        (string)   live demo link (optional)
function ProjectCard({ title = "Untitled project", description = "", tech = [], github, demo }) {
  return (
    <article className="project-card">
      <h3 className="project-title">{title}</h3>
      {description && <p className="project-desc">{description}</p>}

      <ul className="chips" aria-label="Tech stack">
        {tech.map((name) => (
          <li key={name} className="chip">{name}</li>
        ))}
      </ul>

      <div className="project-links">
        {github && (
          <a className="link" href={github} target="_blank" rel="noreferrer">
            GitHub<span className="sr-only"> repository for {title} (opens in a new tab)</span>
          </a>
        )}
        {demo && (
          <a className="link primary" href={demo}>
            Live demo<span className="sr-only"> of {title}</span> &#8594;
          </a>
        )}
      </div>
    </article>
  );
}
