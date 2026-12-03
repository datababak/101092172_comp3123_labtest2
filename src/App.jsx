
import { useState, useEffect } from 'react';
import './App.css';
import WeatherInfo from './WeatherInfo';
import { from } from 'rxjs';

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

    
    // Request weather data from OpenWeatherMap
    const weatherRequest = fetch(url)
      .then(response => {
        if (!response.ok) {
          throw new Error('API Error: ' + response.status);
        }
        return response.json();
      });

    // Convert the Promise into an RxJS Observable
    const weatherObservable = from(weatherRequest);

    // Subscribe to receive the weather information
    weatherObservable.subscribe({
      next: data => {
        setWeather(data);
        setError('');
      },
      error: err => {
        setWeather(null);
        setError(err.message);
      }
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
      {weather && <WeatherInfo weather={weather} />}

    </div>
  );
}

export default App;
