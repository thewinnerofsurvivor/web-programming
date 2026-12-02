// HomePage ("/"): welcome message with links to Courses and About.
function HomePage() {
  usePageTitle("Home");
  const totalCredits = courses.reduce((sum, c) => sum + c.credits, 0);

  return (
    <section className="home">
      <p className="eyebrow">Semester 1 &middot; 2026</p>
      <h1 className="display">
        Find your next <span className="underline">great class</span>.
      </h1>
      <p className="lead">
        Welcome to the Course Catalog. Browse this semester's courses, see who teaches them,
        and open any course for its schedule, room and topics.
      </p>

      <div className="home-actions">
        <Link to="/courses" className="btn btn-primary">
          Browse courses <span aria-hidden="true">&rarr;</span>
        </Link>
        <Link to="/about" className="btn btn-ghost">About this catalog</Link>
      </div>

      <dl className="stats">
        <div><dt>Courses</dt><dd>{courses.length}</dd></div>
        <div><dt>Instructors</dt><dd>{new Set(courses.map((c) => c.instructor)).size}</dd></div>
        <div><dt>Total credits</dt><dd>{totalCredits}</dd></div>
      </dl>
    </section>
  );
}
