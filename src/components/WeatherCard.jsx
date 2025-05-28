import React from "react";

const WeatherCard = ({ weather }) => {
  if (!weather) return null;

  const { name, main, weather: details, wind, visibility } = weather;

  return (
    <div className="weather-card">
      <h2 className="weather-city">
        📍 {name}
      </h2>
      <div className="weather-main">
        <p className="weather-desc">
          {details[0].main} - {details[0].description}
        </p>
        <div className="weather-temp">
          {Math.round(main.temp)}°C
        </div>
      </div>
      <div className="weather-grid">
        <div className="weather-info">
          <div className="info-label">💧 Humidity</div>
          <div className="info-value">{main.humidity}%</div>
        </div>
        <div className="weather-info">
          <div className="info-label">💨 Wind</div>
          <div className="info-value">{wind?.speed || 'N/A'} m/s</div>
        </div>
        <div className="weather-info">
          <div className="info-label">🌡️ Feels Like</div>
          <div className="info-value">{Math.round(main.feels_like)}°C</div>
        </div>
        <div className="weather-info">
          <div className="info-label">👁️ Visibility</div>
          <div className="info-value">{visibility ? (visibility / 1000).toFixed(1) + ' km' : 'N/A'}</div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
