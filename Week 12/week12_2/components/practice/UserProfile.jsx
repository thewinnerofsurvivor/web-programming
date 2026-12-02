// Exercise 2: Fetch a user from an API.
//   - three state variables: user (null), loading (true), error (null)
//   - useEffect with an empty dependency array [] runs once, after the first render
//   - an async fetchUser() is declared inside the effect and called straight away
//     (the effect function itself must not be async)
//   - res.ok is checked because fetch only rejects on network failure, not on 404/500
//   - finally turns loading off whether the request worked or failed
//   - the render shows one of three states: Loading…, Error, or the user
//
// Added beyond the study guide: the cleanup aborts the request with an
// AbortController, so no state is set if the component unmounts mid-fetch.
const USER_URL = "https://jsonplaceholder.typicode.com/users/1";

function UserProfile() {
  const [user, setUser] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    const controller = new AbortController();

    async function fetchUser() {
      try {
        const res = await fetch(USER_URL, { signal: controller.signal });
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setUser(data);
      } catch (err) {
        if (err.name === "AbortError") return;
        setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    fetchUser();
    return () => controller.abort();
  }, []); // empty array: run once on mount

  if (loading) {
    return (
      <p className="state loading" role="status">
        <span className="spinner" aria-hidden="true"></span>
        Loading…
      </p>
    );
  }

  if (error) {
    return <p className="state error" role="alert">Error: {error}</p>;
  }

  return (
    <div className="panel user-card">
      <div className="avatar" aria-hidden="true">
        {user.name.charAt(0)}
      </div>
      <div>
        <h2 className="user-name">{user.name}</h2>
        <p className="user-email">
          <a href={`mailto:${user.email}`}>{user.email}</a>
        </p>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<UserProfile />);
