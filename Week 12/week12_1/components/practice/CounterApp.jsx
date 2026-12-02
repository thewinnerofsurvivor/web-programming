// CounterApp: mounts the counter-with-history practice component.
function CounterApp() {
  return (
    <section className="demo" aria-label="Counter with history">
      <CounterWithHistory />
    </section>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<CounterApp />);
