// Exercise 2: Add & remove items from a list.
//   - tasks: an array of { id, text } objects, starts empty
//   - input: the controlled text box value
//   - addTask() ignores blank input, appends a new object with a
//     functional update ([...prev, newTask]) and clears the box
//   - removeTask(id) uses filter, so the array is never mutated
//   - every <li> gets key={task.id}
function TaskList() {
  const [tasks, setTasks] = React.useState([]);
  const [input, setInput] = React.useState("");

  const addTask = () => {
    const text = input.trim();
    if (!text) return;
    setTasks((prev) => [...prev, { id: Date.now(), text }]);
    setInput("");
  };

  const removeTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addTask();
  };

  return (
    <div className="panel task-card">
      <form className="add-row" onSubmit={handleSubmit}>
        <label htmlFor="task-input" className="sr-only">New task</label>
        <input
          id="task-input"
          className="text-input"
          type="text"
          placeholder="e.g. Read the useState docs"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" className="btn primary" disabled={!input.trim()}>
          Add
        </button>
      </form>

      {tasks.length === 0 ? (
        <p className="empty">No tasks yet. Add one above.</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className="task">
              <span>{task.text}</span>
              <button
                type="button"
                className="remove"
                aria-label={`Remove ${task.text}`}
                onClick={() => removeTask(task.id)}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="task-count" aria-live="polite">
        {tasks.length} {tasks.length === 1 ? "task" : "tasks"}
      </p>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<TaskList />);
