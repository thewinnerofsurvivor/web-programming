// AboutPage ("/about"): a simple about page.
function AboutPage() {
  usePageTitle("About");

  return (
    <section className="about">
      <p className="eyebrow">About</p>
      <h1 className="page-title">About this catalog</h1>
      <p className="lead">
        A small single-page app built for the Week 13 Friday homework on React Router.
      </p>

      <div className="about-grid">
        <div className="about-card">
          <h2>How it works</h2>
          <p>
            One HTML page holds the whole app. React Router reads the URL and decides which page
            component to render, so moving between pages never reloads the browser.
          </p>
        </div>
        <div className="about-card">
          <h2>Routes</h2>
          <ul className="route-list">
            <li><code>/</code> Home</li>
            <li><code>/courses</code> Course list</li>
            <li><code>/courses/:id</code> Course detail</li>
            <li><code>/about</code> This page</li>
            <li><code>*</code> 404 Not Found</li>
          </ul>
        </div>
        <div className="about-card">
          <h2>React Router features used</h2>
          <p>
            <code>Routes</code> and <code>Route</code> for the page map, <code>Link</code> for
            navigation, <code>NavLink</code> to highlight the active page, and
            <code> useParams</code> to read the course id.
          </p>
        </div>
      </div>
    </section>
  );
}
