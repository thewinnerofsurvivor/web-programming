// LocationForm: the three ways to choose a place.
//   City name    -> onCity(name)            (parent geocodes it)
//   Coordinates  -> onCoords(lat, lon)      (validated here first)
//   My location  -> onLocate()              (navigator.geolocation, BONUS)
// It keeps only its own input text in state; the chosen location lives in
// the parent, which passes `busy` and `message` back down.
function LocationForm({ onCity, onCoords, onLocate, onPreset, busy, message }) {
  const [mode, setMode] = React.useState("city"); // "city" | "coords"
  const [city, setCity] = React.useState("");
  const [lat, setLat] = React.useState("");
  const [lon, setLon] = React.useState("");

  // Validation is derived from the inputs: no extra state, no effect
  const latNum = Number(lat);
  const lonNum = Number(lon);
  const latBad = lat !== "" && (Number.isNaN(latNum) || latNum < -90 || latNum > 90);
  const lonBad = lon !== "" && (Number.isNaN(lonNum) || lonNum < -180 || lonNum > 180);
  const coordsReady = lat !== "" && lon !== "" && !latBad && !lonBad;

  function submitCity(e) {
    e.preventDefault();
    if (city.trim()) onCity(city.trim());
  }

  function submitCoords(e) {
    e.preventDefault();
    if (coordsReady) onCoords(latNum, lonNum);
  }

  return (
    <section className="panel location" aria-label="Choose a location">
      <div className="tabs" role="tablist" aria-label="Search by">
        <button role="tab" aria-selected={mode === "city"} className={mode === "city" ? "tab active" : "tab"} onClick={() => setMode("city")}>
          City name
        </button>
        <button role="tab" aria-selected={mode === "coords"} className={mode === "coords" ? "tab active" : "tab"} onClick={() => setMode("coords")}>
          Coordinates
        </button>
      </div>

      {mode === "city" ? (
        <form className="row" onSubmit={submitCity}>
          <label htmlFor="city" className="sr-only">City name</label>
          <input
            id="city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g. Daejeon, Paris, Sydney"
            autoComplete="off"
          />
          <button className="btn primary" type="submit" disabled={busy || !city.trim()}>
            Search
          </button>
        </form>
      ) : (
        <form className="row coords" onSubmit={submitCoords} noValidate>
          <div className="field">
            <label htmlFor="lat">Latitude</label>
            <input id="lat" inputMode="decimal" value={lat} onChange={(e) => setLat(e.target.value)}
              placeholder="37.57" aria-invalid={latBad} />
          </div>
          <div className="field">
            <label htmlFor="lon">Longitude</label>
            <input id="lon" inputMode="decimal" value={lon} onChange={(e) => setLon(e.target.value)}
              placeholder="126.98" aria-invalid={lonBad} />
          </div>
          <button className="btn primary" type="submit" disabled={busy || !coordsReady}>
            Go
          </button>
          {(latBad || lonBad) && (
            <p className="field-error">
              Latitude must be between −90 and 90, longitude between −180 and 180.
            </p>
          )}
        </form>
      )}

      <div className="quick">
        <button className="btn ghost locate" type="button" onClick={onLocate} disabled={busy}>
          📍 Use my location
        </button>
        {PRESET_CITIES.map((place) => (
          <button key={place.name} type="button" className="chip" onClick={() => onPreset(place)}>
            {place.name}
          </button>
        ))}
      </div>

      {message && (
        <p className={`form-msg ${message.type}`} role={message.type === "error" ? "alert" : "status"}>
          {message.text}
        </p>
      )}
    </section>
  );
}
