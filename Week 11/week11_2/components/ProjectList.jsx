// ProjectList: renders an array of projects as ProjectCards.
function ProjectList({ projects }) {
  // Conditional rendering: a message instead of an empty grid
  if (projects.length === 0) {
    return <p className="empty-state">No projects use this technology yet.</p>;
  }

  return (
    <ul className="project-grid">
      {projects.map((project) => (
        // key is the project's stable id, not the array index
        <li key={project.id}>
          <ProjectCard
            title={project.title}
            description={project.description}
            tech={project.tech}
            github={project.github}
            demo={project.demo}
          />
        </li>
      ))}
    </ul>
  );
}
