// ForecastList: the next 5 days, rendered from the API's parallel arrays.
function ForecastList({ daily }) {
  return (
    <section className="forecast" aria-labelledby="forecast-title">
      <h2 id="forecast-title">5-day forecast</h2>
      <ol className="days">
        {daily.time.map((date, i) => {
          const { text, icon } = describeWeather(daily.weather_code[i]);
          return (
            <li key={date} className="day">
              <p className="day-name">{dayLabel(date, i)}</p>
              <span className="day-icon" role="img" aria-label={text}>{icon}</span>
              <p className="day-temps">
                <strong>{Math.round(daily.temperature_2m_max[i])}°</strong>{" "}
                <span>{Math.round(daily.temperature_2m_min[i])}°</span>
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
