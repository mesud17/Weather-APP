import "./WeatherCard.css";

function WeatherCard({ weatherData }) {
  return (
    <div className="weather-card">
      <h2>{weatherData.name}</h2>

      <h1>{weatherData.main.temp}°C</h1>

      <p>{weatherData.weather[0].main}</p>

      <div className="weather-info">
        <p>Humidity: {weatherData.main.humidity}%</p>

        <p>Wind Speed: {weatherData.wind.speed} km/h</p>
      </div>
    </div>
  );
}

export default WeatherCard;