// CoursesPage ("/courses"): every course with its title, instructor
// and a link to "/courses/:id".
function CoursesPage() {
  usePageTitle("Courses");

  return (
    <section>
      <p className="eyebrow">All courses</p>
      <h1 className="page-title">Course list</h1>
      <p className="lead">{courses.length} courses this semester. Pick one to see the full details.</p>

      <ul className="course-grid">
        {courses.map((course) => (
          <li key={course.id} className="course-card">
            <div className="course-card-top">
              <span className="course-code">{course.code}</span>
              <span className={`chip chip-${course.category.toLowerCase()}`}>{course.category}</span>
            </div>
            <h2 className="course-title">{course.title}</h2>
            <p className="course-instructor">
              <span className="muted">Instructor</span> {course.instructor}
            </p>
            <Link
              to={`/courses/${course.id}`}
              className="card-link"
              aria-label={`View details for ${course.title}`}
            >
              View details <span aria-hidden="true">&rarr;</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
