import { useEffect, useState } from "react";
import "./WeatherCard.css";

function WeatherCard({ city }) {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  useEffect(() => {

    const fetchWeather = async () => {

      try {

        setLoading(true);

        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
            city
          )}&units=metric&appid=${API_KEY}`
        );

        if (!response.ok) {
          throw new Error("City not found");
        }

        const data = await response.json();

        setWeatherData(data);
        setError("");

      } catch (err) {

        setError(err.message);

      } finally {

        setLoading(false);

      }
    };

    fetchWeather();

  }, [city]);

  if (loading) {
    return <p className="loading">Loading...</p>;
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  return (
    <div className="weather-card">

      <h2>{weatherData.name}</h2>

      <h1>{weatherData.main.temp}°C</h1>

      <p>{weatherData.weather[0].main}</p>

      <div className="weather-info">

        <p>
          Humidity: {weatherData.main.humidity}%
        </p>

        <p>
          Wind Speed: {weatherData.wind.speed} km/h
        </p>

      </div>

    </div>
  );
}

export default WeatherCard;