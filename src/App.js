import React, { useState } from "react";
import { fetchWeather } from "./api/fetchWeather";
import "./App.css";

function App() {
  const [querry, setQuerry] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const search = async (e) => {
    if (e.key === "Enter") {
      const data = await fetchWeather(querry);

      if (data.error) {
        setError(data.error); // show error
        setWeather(null); // clear old weather data
      } else {
        setWeather(data); // set weather
        setError(""); // clear error message
      }

      setQuerry("");
    }
  };

  return (
    <div className="main-container">
      <input
        type="text"
        className="search"
        placeholder="Search..."
        value={querry}
        onChange={(e) => setQuerry(e.target.value)}
        onKeyDown={search}
      />

      {/* Show Error Message */}
      {error && <p className="error">{error}</p>}

      {/* Show Weather If Found */}
      {weather && weather.main && (
        <div className="city">
          <h2 className="city-name">
            <span>{weather.name}</span>
            <sup>{weather.sys.country}</sup>
          </h2>

          <div className="city-temp">
            {Math.round(weather.main.temp)}
            <sup>&deg;C</sup>
          </div>

          <div className="info">
            <img
              className="city-icon"
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt={weather.weather[0].description}
            />
            <p>{weather.weather[0].description}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
