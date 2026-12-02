// Exercise 1: Toggle visibility.
//   - one boolean state variable, isVisible, starts as false
//   - the button flips it with a functional update: prev => !prev
//   - the button label is picked with a ternary
//   - the paragraph is rendered only when isVisible is true (isVisible && ...)
function ToggleDetail() {
  const [isVisible, setIsVisible] = React.useState(false);

  return (
    <div className="panel toggle-card">
      <h2 className="card-title">What is state?</h2>
      <p className="card-sub">State is data a component owns and can change over time.</p>

      <button
        type="button"
        className="btn primary"
        aria-expanded={isVisible}
        aria-controls="details"
        onClick={() => setIsVisible((prev) => !prev)}
      >
        {isVisible ? "Hide details" : "Show details"}
      </button>

      {isVisible && (
        <p id="details" className="details">
          Props come from the parent and are read-only. State lives inside the
          component and is changed with its setter function. Each time the setter
          is called, React re-renders the component with the new value.
        </p>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<ToggleDetail />);
