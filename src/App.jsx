import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import "./App.css"; // Import the CSS file

export default function WeatherApp() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const apiKey = "d11e95f50d7cf974729b4f4df19dd135";

  const fetchWeather = async (location) => {
    setLoading(true);
    setError(null);

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${apiKey}&units=metric`;
      const response = await fetch(url);
      const data = await response.json();

      if (response.ok && data.cod === 200) {
        setWeather(data);
        setError(null);
      } else {
        if (data.cod === 401) {
          setError(
            "Invalid API key. Please check your OpenWeatherMap API key."
          );
        } else if (data.cod === 404) {
          setError("City not found. Please check the spelling and try again.");
        } else if (data.cod === 429) {
          setError("Too many requests. Please wait and try again.");
        } else {
          setError(data.message || `API Error: ${data.cod || "Unknown error"}`);
        }
        setWeather(null);
      }
    } catch (error) {
      if (error.name === "TypeError" && error.message.includes("fetch")) {
        setError(
          "CORS Error: Cannot access weather API directly from browser. You may need to use a proxy server or deploy this to a backend."
        );
      } else {
        setError(`Network Error: ${error.message}`);
      }
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="weather-bg">
      <div className="weather-container">
        <h1 className="weather-title">🌤️ Weather App</h1>
        <SearchBar onSearch={fetchWeather} />
        {loading && (
          <div className="loading-section">
            <div className="loading-spinner"></div>
            <p>Loading weather data...</p>
          </div>
        )}
        {error && <div className="error-message">⚠️ {error}</div>}
        <WeatherCard weather={weather} />
        {!weather && !loading && !error && (
          <div className="empty-section">
            <div className="empty-icon">🌍</div>
            <p className="empty-text">
              Enter a city name to get current weather information
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
