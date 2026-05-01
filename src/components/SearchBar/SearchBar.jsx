import { useState } from "react";
import WeatherCard from "../WeatherCard/WeatherCard";
import "./SearchBar.css";

function SearchBar() {
  const [city, setCity] = useState("");
  const [searchCity, setSearchCity] = useState("");

  const handleSearch = () => {
    setSearchCity(city);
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

        <button onClick={handleSearch}>
          Search
        </button>
      </div>

      {searchCity && (
        <WeatherCard city={searchCity} />  //Short-Circuit Evaluation
      )}
    </div>
  );
}

export default SearchBar;