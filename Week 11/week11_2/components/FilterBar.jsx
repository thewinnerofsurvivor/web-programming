// FilterBar: one button per technology, plus "All".
// It does not hold the selection itself. The parent passes the current
// value down (active) and a function to call on click (onSelect),
// so data still flows one way: parent to child.
function FilterBar({ options, active, onSelect }) {
  return (
    <div className="filter-bar" role="group" aria-label="Filter projects by technology">
      {["All", ...options].map((option) => (
        <button
          key={option}
          type="button"
          className={option === active ? "filter is-active" : "filter"}
          aria-pressed={option === active}
          onClick={() => onSelect(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
