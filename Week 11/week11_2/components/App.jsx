// App: the parent. It owns the project data and the selected filter,
// and passes both down as props.
function App() {
  // The chosen technology. useState is next week's topic; here it just
  // lets App remember which FilterBar button was clicked.
  const [activeTech, setActiveTech] = React.useState("All");

  // Every technology used by any project, sorted, without duplicates
  const techOptions = [...new Set(PROJECTS.flatMap((p) => p.tech))].sort();

  const visible =
    activeTech === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.tech.includes(activeTech));

  return (
    <>
      <FilterBar options={techOptions} active={activeTech} onSelect={setActiveTech} />

      <p className="result-count" aria-live="polite">
        Showing {visible.length} of {PROJECTS.length} projects
        {activeTech !== "All" && <> using <strong>{activeTech}</strong></>}
      </p>

      <ProjectList projects={visible} />
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
