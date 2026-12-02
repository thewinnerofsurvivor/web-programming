// GitHubUserLookup: Week 12 Friday practice (originally the code challenge).
//
// State
//   input   what is typed in the box (changes on every keystroke)
//   query   the username we actually fetch (changes after 500 ms of no
//           typing, or at once when Search is pressed)
//   status  "idle" | "loading" | "success" | "error"
//   user    the profile JSON, error  the message to show
//
// Effects
//   1. Debounce: [input] -> wait 500 ms -> setQuery. The cleanup clears the
//      timer, so each keystroke cancels the previous countdown.
//   2. Fetch:    [query] -> fetch the profile. The cleanup aborts the
//      request still in flight (BONUS), so a slow old response can never
//      replace a newer one.
const { useState, useEffect } = React;

const DEBOUNCE_MS = 500;
const EXAMPLES = ["octocat", "muxiddin19", "thewinnerofsurvivor"];

function GitHubUserLookup() {
  const [input, setInput] = useState("octocat");
  const [query, setQuery] = useState("octocat");
  const [status, setStatus] = useState("idle");
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  // Effect 1: debounce the typed text into the query
  useEffect(() => {
    const timerId = setTimeout(() => setQuery(input.trim()), DEBOUNCE_MS);
    return () => clearTimeout(timerId); // cancel if another key comes first
  }, [input]);

  // Effect 2: fetch whenever the query changes
  useEffect(() => {
    if (query === "") {
      setStatus("idle");
      setUser(null);
      return; // nothing to fetch, nothing to clean up
    }

    const controller = new AbortController();

    // An effect cannot be async itself, so define an async function and call it
    async function fetchUser() {
      setStatus("loading");
      setError(null);
      try {
        const res = await fetch(
          `https://api.github.com/users/${encodeURIComponent(query)}`,
          { signal: controller.signal }
        );
        if (res.status === 404) throw new Error(`No GitHub user called "${query}" (404).`);
        if (res.status === 403) throw new Error("GitHub's rate limit was reached (60 lookups per hour). Try again later.");
        if (!res.ok) throw new Error(`GitHub answered with status ${res.status}.`);

        const data = await res.json();
        setUser(data);
        setStatus("success");
      } catch (err) {
        if (err.name === "AbortError") return; // a newer query replaced this one
        setError(
          err instanceof TypeError ? "Network error: check your internet connection." : err.message
        );
        setStatus("error");
      }
    }

    fetchUser();
    return () => controller.abort();
  }, [query]);

  // Search button: skip the debounce wait and fetch at once
  function handleSubmit(e) {
    e.preventDefault();
    setQuery(input.trim());
  }

  function pickExample(name) {
    setInput(name);
    setQuery(name);
  }

  const waiting = input.trim() !== query; // typed, but the 500 ms are not up yet

  return (
    <div className="lookup">
      <form className="search panel" onSubmit={handleSubmit} role="search">
        <label htmlFor="username" className="sr-only">GitHub username</label>
        <input
          id="username"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="GitHub username"
          autoComplete="off"
          spellCheck="false"
        />
        <button className="btn primary" type="submit" disabled={input.trim() === ""}>
          Search
        </button>
      </form>

      <p className="examples">
        Try:{" "}
        {EXAMPLES.map((name) => (
          <button key={name} type="button" className="chip" onClick={() => pickExample(name)}>
            {name}
          </button>
        ))}
      </p>

      <div className="result" aria-live="polite" aria-busy={status === "loading"}>
        {status === "idle" && <p className="state">Type a username to look it up.</p>}

        {status === "loading" && (
          <p className="state loading">
            <span className="spinner" aria-hidden="true" /> Loading @{query}&hellip;
          </p>
        )}

        {status === "error" && <p className="state error" role="alert">{error}</p>}

        {status === "success" && user && <UserCard user={user} />}

        {waiting && status !== "loading" && (
          <p className="hint">Waiting for you to stop typing&hellip;</p>
        )}
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<GitHubUserLookup />);
