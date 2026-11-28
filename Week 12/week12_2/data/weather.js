// Weather data helpers. Plain JS, no UI.

// Open-Meteo: free, no API key.
// Forecast docs:  https://open-meteo.com/en/docs
// Geocoding docs: https://open-meteo.com/en/docs/geocoding-api
function forecastUrl(lat, lon) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: "temperature_2m,apparent_temperature,relative_humidity_2m,is_day,weather_code,wind_speed_10m",
    daily: "weather_code,temperature_2m_max,temperature_2m_min",
    timezone: "auto",
    forecast_days: "5",
  });
  return `https://api.open-meteo.com/v1/forecast?${params}`;
}

function geocodeUrl(city) {
  const params = new URLSearchParams({ name: city, count: "1", language: "en", format: "json" });
  return `https://geocoding-api.open-meteo.com/v1/search?${params}`;
}

// WMO weather interpretation codes -> [description, icon]
const WEATHER_CODES = {
  0: ["Clear sky", "☀️"],
  1: ["Mainly clear", "🌤️"],
  2: ["Partly cloudy", "⛅"],
  3: ["Overcast", "☁️"],
  45: ["Fog", "🌫️"],
  48: ["Freezing fog", "🌫️"],
  51: ["Light drizzle", "🌦️"],
  53: ["Drizzle", "🌦️"],
  55: ["Heavy drizzle", "🌧️"],
  56: ["Light freezing drizzle", "🌧️"],
  57: ["Freezing drizzle", "🌧️"],
  61: ["Light rain", "🌦️"],
  63: ["Rain", "🌧️"],
  65: ["Heavy rain", "🌧️"],
  66: ["Light freezing rain", "🌧️"],
  67: ["Freezing rain", "🌧️"],
  71: ["Light snow", "🌨️"],
  73: ["Snow", "🌨️"],
  75: ["Heavy snow", "❄️"],
  77: ["Snow grains", "🌨️"],
  80: ["Light showers", "🌦️"],
  81: ["Showers", "🌧️"],
  82: ["Violent showers", "⛈️"],
  85: ["Snow showers", "🌨️"],
  86: ["Heavy snow showers", "❄️"],
  95: ["Thunderstorm", "⛈️"],
  96: ["Thunderstorm with hail", "⛈️"],
  99: ["Severe thunderstorm with hail", "⛈️"],
};

function describeWeather(code, isDay = 1) {
  const [text, icon] = WEATHER_CODES[code] || ["Unknown conditions", "🌡️"];
  // Clear skies at night get a moon instead of a sun
  if (!isDay && (code === 0 || code === 1)) return { text, icon: "🌙" };
  return { text, icon };
}

// Quick picks, so the dashboard works without typing
const PRESET_CITIES = [
  { name: "Seoul",    country: "South Korea",    latitude: 37.5665, longitude: 126.978 },
  { name: "Busan",    country: "South Korea",    latitude: 35.1796, longitude: 129.0756 },
  { name: "Tokyo",    country: "Japan",          latitude: 35.6762, longitude: 139.6503 },
  { name: "London",   country: "United Kingdom", latitude: 51.5074, longitude: -0.1278 },
  { name: "New York", country: "United States",  latitude: 40.7128, longitude: -74.006 },
];

const DEFAULT_LOCATION = PRESET_CITIES[0];
const LOCATION_KEY = "week12-weather-location";

// Error messages a person can act on
const NETWORK_ERROR =
  "Network error: you seem to be offline, or the weather service cannot be reached.";

function httpErrorMessage(status, reason) {
  if (status === 429) return "Too many requests: the weather service's rate limit was reached. Wait a minute and try again.";
  if (status === 400) return `The service rejected the request${reason ? `: ${reason}` : ""}. Check the coordinates.`;
  if (status >= 500) return `The weather service is having trouble (status ${status}). Try again shortly.`;
  return `Unexpected response from the weather service (status ${status}).`;
}

// "2026-11-28" -> "Today" / "Sun"
function dayLabel(isoDate, index) {
  if (index === 0) return "Today";
  return new Date(isoDate + "T12:00").toLocaleDateString("en-US", { weekday: "short" });
}
