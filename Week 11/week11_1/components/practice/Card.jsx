// Exercise 3: Layout with props.children.
//   - Card takes a title prop plus children
//   - children is whatever JSX is placed between <Card> and </Card>,
//     so the same box can wrap a list, a paragraph, or anything else
//   - Card does not need to know what its content is: it only draws the frame
function Card({ title, children }) {
  return (
    <section className="content-card">
      <h3 className="content-card-title">{title}</h3>
      {children}
    </section>
  );
}

function App() {
  return (
    <div className="card-stack">
      <Card title="Lecture Topics">
        <ul>
          <li>Components</li>
          <li>Props</li>
        </ul>
      </Card>

      <Card title="Homework">
        <p>Build a student portfolio component</p>
      </Card>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
