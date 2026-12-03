
# SkyView - Weather App

**COMP3123 - Full Stack Development I**  
**Lab Test 2**  
**Student ID:** 101092172

## Project Description

SkyView is a React weather application that allows users to search for a city and view its current weather conditions.

The application uses the OpenWeatherMap API to get live weather information. I designed the interface with a sky-blue background, clouds, weather icons, and different background colours based on the weather conditions.

## Features

- Search for weather by city name
- Display current temperature in Celsius
- Show weather conditions and icons
- Display feels-like temperature
- Show humidity, wind speed, and air pressure
- Change weather card colours based on conditions
- Display error messages for invalid cities
- Responsive design for different screen sizes

## Technologies Used

- React
- JavaScript
- HTML and CSS
- Vite
- OpenWeatherMap API
- RxJS
- Git and GitHub
- Vercel

## React Concepts

The project uses the following React concepts:

- **useState:** Stores the city name, weather information, and error messages.
- **useEffect:** Loads Toronto weather when the application starts.
- **Props:** Passes weather information from App.jsx to WeatherInfo.jsx.
- **Components:** Separates the main application and weather display.
- **RxJS Observable:** Handles weather API responses using an Observable.

## API

This application uses the OpenWeatherMap Current Weather API.

API Website:
https://openweathermap.org/api

Weather data is requested using the city name and an API key. Temperature is displayed in Celsius using the metric unit setting.

## How to Run the Project

1. Clone the GitHub repository:

```bash
git clone https://github.com/datababak/101092172_comp3123_labtest2.git
```

2. Open the project folder:

```bash
cd 101092172_comp3123_labtest2
```

3. Install the required packages:

```bash
npm install
```

4. Create a `.env.local` file in the main project folder and add:

```env
VITE_WEATHER_API_KEY=YOUR_API_KEY
```

Replace `YOUR_API_KEY` with a valid OpenWeatherMap API key.

5. Start the application:

```bash
npm run dev
```

6. Open the local address displayed by Vite in your browser.

## Screenshots

### 1. SkyView Weather App - Greater Sudbury

The application displays live weather information, including the temperature, humidity, wind speed, and pressure.

![SkyView Sudbury](screenshots/04-skyview-sudbury.png)

### 2. Live Weather on Vercel - Toronto

The deployed application retrieves current Toronto weather using the OpenWeatherMap API.

![SkyView Toronto](screenshots/06-vercel-live-weather.png)

### 3. Postman API Test

The Postman screenshot shows a successful GET request to OpenWeatherMap with a 200 OK response.

![Postman Response](screenshots/05-postman-toronto.png)

### 4. Invalid Entry

The deployed application returns Error if the city doesn't exist

![SkyView Toronto](screenshots/07-Invalid.png)

## Live Application

https://101092172-comp3123-labtest2.vercel.app

## GitHub Repository

https://github.com/datababak/101092172_comp3123_labtest2

## Notes

- An OpenWeatherMap API key is required.
- The API key is stored in `.env.local` for local development.
- The `.env.local` file is excluded from Git.
- Weather information changes depending on the selected city.
- The application is deployed on Vercel.
