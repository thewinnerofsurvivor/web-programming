// WeatherDashboard: owns the chosen location and the fetched weather.
//
// Where each piece of work lives (slide 35's decision tree):
//   Turning a city NAME into coordinates  -> event handler (the user clicked Search)
//   Fetching weather for the COORDINATES  -> useEffect([lat, lon]): sync with an
//                                            outside system whenever they change
//   Remembering the last location         -> useEffect([location]) + localStorage,
//                                            read back with a lazy initializer
//   Tab title                             -> useEffect([weather])
//   Temperatures, labels, descriptions    -> computed during render
function loadSavedLocation() {
  try {
    const saved = JSON.parse(localStorage.getItem(LOCATION_KEY));
    if (saved && typeof saved.latitude === "number" && typeof saved.longitude === "number") return saved;
  } catch (e) {
    /* corrupted value: fall back to the default */
  }
  return DEFAULT_LOCATION;
}

const PAGE_TITLE = document.title;

function WeatherDashboard() {
  const [location, setLocation] = React.useState(loadSavedLocation); // lazy: runs once
  const [weather, setWeather] = React.useState(null);  // last successful response
  const [status, setStatus] = React.useState("loading"); // "loading" | "success" | "error"
  const [error, setError] = React.useState(null);
  const [reloadKey, setReloadKey] = React.useState(0); // bump to retry
  const [searching, setSearching] = React.useState(false);
  const [message, setMessage] = React.useState(null); // { type, text } for the form

  // The geocoding request in flight, so a newer search can cancel it
  const geocodeAbort = React.useRef(null);

  const { latitude, longitude } = location;

  // ---- Effect: fetch the weather whenever the coordinates change ----
  React.useEffect(() => {
    const controller = new AbortController();

    async function loadWeather() {
      setStatus("loading");
      setError(null);
      try {
        const res = await fetch(forecastUrl(latitude, longitude), { signal: controller.signal });
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(httpErrorMessage(res.status, body.reason));
        }
        const data = await res.json();
        // Keep the location with the data it belongs to
        setWeather({ ...data, location });
        setStatus("success");
      } catch (err) {
        if (err.name === "AbortError") return; // replaced by a newer request
        setError(err instanceof TypeError ? NETWORK_ERROR : err.message);
        setStatus("error");
      }
    }

    loadWeather();
    return () => controller.abort(); // cleanup: cancel if the location changes again
    // `location` is read only to label the result; the coordinates decide when to refetch
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [latitude, longitude, reloadKey]);

  // ---- Effect: remember the location across refreshes ----
  React.useEffect(() => {
    localStorage.setItem(LOCATION_KEY, JSON.stringify(location));
  }, [location]);

  // ---- Effect: show the temperature in the browser tab ----
  React.useEffect(() => {
    if (!weather) return;
    document.title = `${Math.round(weather.current.temperature_2m)}° ${weather.location.name} | Weather Dashboard`;
    return () => { document.title = PAGE_TITLE; };
  }, [weather]);

  // ---- Event handlers ----
  async function searchCity(name) {
    geocodeAbort.current?.abort(); // cancel an older search still running
    const controller = new AbortController();
    geocodeAbort.current = controller;

    setSearching(true);
    setMessage({ type: "info", text: `Looking up "${name}"…` });
    try {
      const res = await fetch(geocodeUrl(name), { signal: controller.signal });
      if (!res.ok) throw new Error(httpErrorMessage(res.status));
      const data = await res.json();
      const match = data.results && data.results[0];
      if (!match) {
        setMessage({ type: "error", text: `No place called "${name}" was found. Check the spelling.` });
        return;
      }
      setLocation({
        name: match.name,
        country: match.country || "",
        latitude: match.latitude,
        longitude: match.longitude,
      });
      setMessage(null);
    } catch (err) {
      if (err.name === "AbortError") return;
      setMessage({ type: "error", text: err instanceof TypeError ? NETWORK_ERROR : err.message });
    } finally {
      if (geocodeAbort.current === controller) setSearching(false);
    }
  }

  function chooseCoords(lat, lon) {
    setMessage(null);
    setLocation({ name: "Custom coordinates", country: "", latitude: lat, longitude: lon });
  }

  function choosePreset(place) {
    setMessage(null);
    setLocation(place);
  }

  // BONUS: browser geolocation
  function locateMe() {
    if (!("geolocation" in navigator)) {
      setMessage({ type: "error", text: "This browser cannot share its location." });
      return;
    }
    setSearching(true);
    setMessage({ type: "info", text: "Asking your browser for your location…" });
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setSearching(false);
        setMessage(null);
        setLocation({
          name: "Your location",
          country: "",
          latitude: Number(pos.coords.latitude.toFixed(4)),
          longitude: Number(pos.coords.longitude.toFixed(4)),
        });
      },
      (err) => {
        setSearching(false);
        const reasons = {
          1: "Location permission was denied. Allow it in your browser, or search by city instead.",
          2: "Your position could not be determined.",
          3: "Finding your location took too long. Try again.",
        };
        setMessage({ type: "error", text: reasons[err.code] || "Could not get your location." });
      },
      { timeout: 10000, maximumAge: 300000 }
    );
  }

  // ---- Render ----
  const updating = status === "loading" && weather !== null;

  return (
    <div className="dashboard">
      <LocationForm
        onCity={searchCity}
        onCoords={chooseCoords}
        onLocate={locateMe}
        onPreset={choosePreset}
        busy={searching}
        message={message}
      />

      <div className="weather-area" aria-live="polite" aria-busy={status === "loading"}>
        {status === "loading" && (
          <p className="state loading">
            <span className="spinner" aria-hidden="true" />
            Loading weather for {location.name}&hellip;
          </p>
        )}

        {status === "error" && (
          <div className="state error" role="alert">
            <p>{error}</p>
            <button className="btn" onClick={() => setReloadKey((k) => k + 1)}>Try again</button>
          </div>
        )}

        {weather && (
          <>
            <WeatherCard weather={weather} updating={updating || status === "error"} />
            <ForecastList daily={weather.daily} />
          </>
        )}
      </div>
    </div>
  );
}
