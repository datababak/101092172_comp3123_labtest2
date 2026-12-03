
import { useState, useEffect } from 'react';
import './App.css';

function App() {

  // Store weather information, city name, and errors
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState('Toronto');
  const [error, setError] = useState('');

  // Get weather information for the selected city
  function getWeather(cityName) {

    if (cityName.trim() === '') {
      setError('Please enter a city name');
      return;
    }

    const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cityName)}&appid=${apiKey}&units=metric`;

    fetch(url)
      .then(response => {

        if (!response.ok) {
          throw new Error('API Error: ' + response.status);
        }

        return response.json();
      })
      .then(data => {
        setWeather(data);
        setError('');
      })
      .catch(err => {
        setWeather(null);
        setError(err.message);
      });
  }

  // Load Toronto weather when the application starts
  useEffect(() => {
    getWeather('Toronto');
  }, []);

  return (
    <div className={`weather-container ${weather ? weather.weather[0].main.toLowerCase() : 'clear'}`}>

      <h1>SkyView ☁️</h1>
      <p>Your city. Your sky. Right now.</p>

      {/* City search */}
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={() => getWeather(city)}>
        Search
      </button>

      {/* Display error messages */}
      {error && <p>{error}</p>}

      {/* Display weather information */}
      {weather && (
        <div className="weather-info">

          <h2>{weather.name}, {weather.sys.country}</h2>

          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt={weather.weather[0].description}
          />

          <h3>{Math.round(weather.main.temp)}°C</h3>

          <p>{weather.weather[0].description}</p>

          <p>Feels Like: {Math.round(weather.main.feels_like)}°C</p>

          <p>Humidity: {weather.main.humidity}%</p>

          <p>Wind Speed: {weather.wind.speed} m/s</p>

          <p>Pressure: {weather.main.pressure} hPa</p>

        </div>
      )}

    </div>
  );
}

export default App;
