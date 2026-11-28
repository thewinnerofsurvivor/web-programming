// StarRating: turns a 0–5 number into full, half and empty stars.
// One job: show a rating. It never changes the value it receives.
function StarRating({ rating = 0, max = 5 }) {
  // Keep the value inside 0..max and round to the nearest half star
  const safe = Math.min(Math.max(rating, 0), max);
  const rounded = Math.round(safe * 2) / 2;

  const full = Math.floor(rounded);
  const half = rounded % 1 !== 0;
  const empty = max - full - (half ? 1 : 0);

  return (
    <div className="rating">
      {/* Screen readers hear the number, not five star glyphs */}
      <span className="stars" aria-hidden="true">
        {"★".repeat(full)}
        {half && <span className="half">★</span>}
        <span className="empty">{"★".repeat(empty)}</span>
      </span>
      <span className="rating-text">
        {safe} / {max} stars
      </span>
    </div>
  );
}
