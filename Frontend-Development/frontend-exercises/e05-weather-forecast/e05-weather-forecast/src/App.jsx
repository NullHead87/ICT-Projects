import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

export default function App() {
  const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

  const [city, setCity] = useState("");
  const [forecast, setForecast] = useState(null);
  const [savedCities, setSavedCities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async (targetCity) => {
    try {
      setLoading(true);
      setError("");
      const res = await axios.get(
        "https://api.openweathermap.org/data/2.5/forecast",
        {
          params: {
            q: `${targetCity},FI`,
            units: "metric",
            appid: API_KEY,
          },
        }
      );
      setForecast(res.data);
    } catch (err) {
      setForecast(null);
      setError("Haku epäonnistui tai kaupunkia ei löytynyt.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = city.trim();
    if (!trimmed) return;
    fetchWeather(trimmed);
  };

  const removeCity = (name) => {
    const updated = savedCities.filter((c) => c !== name);
    setSavedCities(updated);
    localStorage.setItem("cities", JSON.stringify(updated));
  };

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("cities")) || [];
    setSavedCities(stored);
    if (stored.length > 0) {
      fetchWeather(stored[0]);
    }
  }, []);

  return (
    <div className="app">
      <h1>Weather Forecast</h1>

      <form onSubmit={handleSearch} className="search">
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city"
        />
        <button type="submit" disabled={loading || !city.trim()}>
          {loading ? "Loading..." : "Get Forecast"}
        </button>
      </form>

      {savedCities.length > 0 && (
        <div className="saved">
          {savedCities.map((c) => (
            <div key={c} className="saved-item">
              <span onClick={() => fetchWeather(c)}>{c}</span>
              <button onClick={() => removeCity(c)}>x</button>
            </div>
          ))}
        </div>
      )}

      {error && <p className="error">{error}</p>}

      {forecast && (
        <div className="forecast">
          <h2>{forecast.city.name}</h2>

          <div className="forecast-grid">
            {forecast.list.slice(0, 5).map((item, i) => (
              <div key={i} className="card">
                <p className="card-time">
                  {new Date(item.dt_txt).toLocaleString()}
                </p>
                <img
                  src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                  alt={item.weather[0].description}
                />
                <p className="card-temp">
                  {Math.round(item.main.temp)} °C
                </p>
                <p className="card-desc">
                  {item.weather[0].description}
                </p>
                <div className="card-extra">
                  <span>Feels like {Math.round(item.main.feels_like)} °C</span>
                  <span>Humidity {item.main.humidity} %</span>
                  <span>Wind {Math.round(item.wind.speed)} m/s</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
