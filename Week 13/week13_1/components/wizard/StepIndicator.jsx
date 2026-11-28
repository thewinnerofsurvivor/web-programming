// StepIndicator: "Step 2 of 3" plus a three-part progress bar.
function StepIndicator({ step, total, titles }) {
  return (
    <div className="steps">
      <p className="steps-label">
        Step {step} of {total} <span>· {titles[step - 1]}</span>
      </p>
      <ol className="steps-bar" aria-hidden="true">
        {titles.map((title, i) => (
          <li key={title} className={i + 1 <= step ? "done" : ""} />
        ))}
      </ol>
    </div>
  );
}
