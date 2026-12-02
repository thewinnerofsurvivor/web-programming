// Navbar (bonus): NavLink adds the "active" class to the link that matches
// the current URL, and sets aria-current="page" for screen readers.
// `end` on Home stops "/" from matching every route.
// Courses has no `end`, so it stays highlighted on /courses/3 as well.
function Navbar() {
  const links = [
    { to: "/", label: "Home", end: true },
    { to: "/courses", label: "Courses" },
    { to: "/about", label: "About" },
  ];

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-mark" aria-hidden="true">C</span>
          <span>Course<em>Catalog</em></span>
        </Link>
        <nav aria-label="Main">
          <ul className="nav-links">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
