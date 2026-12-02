// NotFoundPage ("*"): catches any URL that no other route matches.
function NotFoundPage() {
  const location = useLocation();
  usePageTitle("Page not found");

  return (
    <section className="not-found">
      <p className="big-404" aria-hidden="true">404</p>
      <h1 className="page-title">Page not found</h1>
      <p className="lead">
        Nothing lives at <code>{location.pathname}</code>. It may have moved, or the link may be mistyped.
      </p>
      <Link to="/" className="btn btn-primary">Back to home</Link>
    </section>
  );
}
