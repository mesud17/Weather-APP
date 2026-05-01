import { useState } from "react";
import { fetchWeather } from "../../services/weatherApi";
import WeatherCard from "../WeatherCard/WeatherCard";
import "./SearchBar.css";

function SearchBar() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!city) return;

    try {
      setLoading(true);

      const data = await fetchWeather(city);

      setWeatherData(data);
      setError("");
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="search-wrapper">
      <h1 className="title">Weather App</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button onClick={handleSearch}>Search</button>
      </div>

      {loading && <p className="loading">Loading...</p>}

      {error && <p className="error">{error}</p>}

      {weatherData && <WeatherCard weatherData={weatherData} />}
    </div>
  );
}

export default SearchBar;