// Exercise 3: Lift state between two counters.
//   - PlayerScore has no state of its own: it shows the score it is given
//     and calls onIncrement / onDecrement when its buttons are clicked
//   - ScoreBoard (the parent) owns both scores, p1 and p2
//   - because the parent holds both values it can show the total;
//     data flows down as props, events flow up as callbacks
function PlayerScore({ name, score, onIncrement, onDecrement }) {
  return (
    <div className="panel player">
      <h2 className="player-name">{name}</h2>
      <p className="player-score" aria-live="polite">{score}</p>
      <div className="player-controls">
        <button type="button" className="btn" aria-label={`Decrease ${name}`} onClick={onDecrement}>
          −
        </button>
        <button type="button" className="btn primary" aria-label={`Increase ${name}`} onClick={onIncrement}>
          +
        </button>
      </div>
    </div>
  );
}

function ScoreBoard() {
  const [p1, setP1] = React.useState(0);
  const [p2, setP2] = React.useState(0);

  return (
    <div className="scoreboard">
      <div className="players">
        <PlayerScore
          name="Player 1"
          score={p1}
          onIncrement={() => setP1((prev) => prev + 1)}
          onDecrement={() => setP1((prev) => prev - 1)}
        />
        <PlayerScore
          name="Player 2"
          score={p2}
          onIncrement={() => setP2((prev) => prev + 1)}
          onDecrement={() => setP2((prev) => prev - 1)}
        />
      </div>
      <p className="total panel">
        Total: <strong>{p1 + p2}</strong>
      </p>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<ScoreBoard />);
