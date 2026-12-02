// Exercise 2: Render a list of notifications.
//   - notifications is an array of { id, type, message } objects
//   - NotificationList turns it into <NotificationItem /> elements with .map()
//   - each item gets key={n.id}: a stable id, never the array index
//   - NotificationItem picks its icon with a ternary chain:
//       success -> ✅, warning -> ⚠, anything else -> ℹ
//   - the type also becomes a class name, so each kind gets its own colour
const notifications = [
  { id: 1, type: "success", message: "Profile updated successfully" },
  { id: 2, type: "warning", message: "Password expires in 3 days" },
  { id: 3, type: "info", message: "New lecture materials available" },
];

function NotificationItem({ type, message }) {
  const icon = type === "success" ? "✅" : type === "warning" ? "⚠" : "ℹ";

  return (
    <li className={`notification ${type}`}>
      <span className="notification-icon" aria-hidden="true">{icon}</span>
      <span>
        <span className="sr-only">{type}: </span>
        {message}
      </span>
    </li>
  );
}

function NotificationList() {
  return (
    <ul className="notification-list">
      {notifications.map((n) => (
        <NotificationItem key={n.id} type={n.type} message={n.message} />
      ))}
    </ul>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<NotificationList />);
