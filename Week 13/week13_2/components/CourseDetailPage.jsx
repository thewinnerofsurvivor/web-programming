// CourseDetailPage ("/courses/:id"): useParams reads the id from the URL.
// The URL gives a string, so it is converted with Number() before comparing.
// An id with no matching course (e.g. /courses/99) shows a friendly message.
function CourseDetailPage() {
  const { id } = useParams();
  const course = courses.find((c) => c.id === Number(id));
  usePageTitle(course ? course.title : "Course not found");

  if (!course) {
    return (
      <section className="empty-state">
        <p className="eyebrow">Course #{id}</p>
        <h1 className="page-title">We couldn't find that course</h1>
        <p className="lead">There is no course with the id &ldquo;{id}&rdquo;.</p>
        <Link to="/courses" className="btn btn-primary">Back to all courses</Link>
      </section>
    );
  }

  const index = courses.indexOf(course);
  const prev = courses[index - 1];
  const next = courses[index + 1];

  return (
    <article className="detail">
      <Link to="/courses" className="back-link">
        <span aria-hidden="true">&larr;</span> All courses
      </Link>

      <header className="detail-header">
        <div className="course-card-top">
          <span className="course-code">{course.code}</span>
          <span className={`chip chip-${course.category.toLowerCase()}`}>{course.category}</span>
        </div>
        <h1 className="page-title">{course.title}</h1>
        <p className="detail-instructor">Taught by <strong>{course.instructor}</strong></p>
      </header>

      <div className="detail-layout">
        <div className="detail-body">
          <h2>About this course</h2>
          <p>{course.description}</p>

          <h2>What you will learn</h2>
          <ul className="topic-list">
            {course.topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        </div>

        <aside className="facts" aria-label="Course facts">
          <dl>
            <div><dt>Course ID</dt><dd>{course.id}</dd></div>
            <div><dt>Credits</dt><dd>{course.credits}</dd></div>
            <div><dt>Level</dt><dd>{course.level}</dd></div>
            <div><dt>Schedule</dt><dd>{course.schedule}</dd></div>
            <div><dt>Room</dt><dd>{course.room}</dd></div>
          </dl>
        </aside>
      </div>

      <nav className="pager" aria-label="Other courses">
        {prev ? (
          <Link to={`/courses/${prev.id}`} className="pager-link">
            <span className="muted">&larr; Previous</span>
            {prev.title}
          </Link>
        ) : <span />}
        {next && (
          <Link to={`/courses/${next.id}`} className="pager-link pager-next">
            <span className="muted">Next &rarr;</span>
            {next.title}
          </Link>
        )}
      </nav>
    </article>
  );
}
