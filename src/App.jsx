import './App.css';

function App() {
  return (
    <div className="weather-container">
      <h1>Weather App</h1>

      <p>Check the current weather in your city.</p>

      <input
        type="text"
        placeholder="Enter city name"
      />

      <button>Search</button>

      <div className="weather-info">
        <h2>Toronto</h2>
        <h3>5°C</h3>
        <p>Clear Sky</p>
      </div>
    </div>
  );
}

export default App;