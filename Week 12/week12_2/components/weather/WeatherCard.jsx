// WeatherCard: current conditions for one place. Pure display.
function WeatherCard({ weather, updating }) {
  const { location, current, current_units: units } = weather;
  const { text, icon } = describeWeather(current.weather_code, current.is_day);
  const place = location.country ? `${location.name}, ${location.country}` : location.name;

  return (
    <article className={updating ? "weather-card updating" : "weather-card"}>
      <div className="wc-top">
        <div>
          <h2 className="wc-place">{place}</h2>
          <p className="wc-coords">
            {location.latitude.toFixed(2)}°, {location.longitude.toFixed(2)}° · local time{" "}
            {current.time.slice(11, 16)} {weather.timezone_abbreviation}
          </p>
        </div>
        <span className="wc-icon" aria-hidden="true">{icon}</span>
      </div>

      <p className="wc-temp">
        {current.temperature_2m.toFixed(1)}
        <span>{units.temperature_2m}</span>
      </p>
      <p className="wc-desc">{text}</p>

      <dl className="wc-stats">
        <div>
          <dt>Wind</dt>
          <dd>{current.wind_speed_10m} {units.wind_speed_10m}</dd>
        </div>
        <div>
          <dt>Feels like</dt>
          <dd>{current.apparent_temperature.toFixed(1)}{units.apparent_temperature}</dd>
        </div>
        <div>
          <dt>Humidity</dt>
          <dd>{current.relative_humidity_2m}{units.relative_humidity_2m}</dd>
        </div>
      </dl>
    </article>
  );
}
