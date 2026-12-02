// router.jsx: pull the React Router pieces off the UMD global once.
// Every component file shares this global scope, so declaring these
// again in another file would throw "Identifier has already been declared".
const { HashRouter, Routes, Route, Link, NavLink, useParams, useLocation } = ReactRouterDOM;

// Small helper used by every page: sets the browser tab title.
function usePageTitle(title) {
  React.useEffect(() => {
    document.title = `${title} | Course Catalog`;
  }, [title]);
}
