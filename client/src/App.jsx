import { useState, useEffect } from 'react'
import './App.css'

// Loads weather from Open-Meteo using the selected city's coordinates.
import cityForecast from './api/cityForecast'
import CitySearchBar from './CitySearchBar.jsx'

import TodaysWeatherPanel from './TodaysWeatherPanel/TodaysWeatherPanel.jsx'

// React remembers state between renders. A setter queues a render with the new value.
function App() {

  // Save the weather response here. selectedCity holds the place separately.
  const [forecast, setForecast] = useState(null)

  // CitySearchBar reports a failed city search here.
  const [citySearchError, setCitySearchError] = useState(null)

  // Show a page message if the weather request fails.
  const [forecastError, setForecastError] = useState(null)

  // The selected result includes the city name, region, and coordinates.
  const [selectedCity, setSelectedCity] = useState(null)

  function handleCityChange(place) {
    // Return early if the search bar passes the exact same result again.
    if (place === selectedCity) return;

    // Hide the old weather while the newly selected city loads.
    setForecast(null);
    setSelectedCity(place);
  }

  // Load the weather after the selected city changes. null means no city has been picked.
  useEffect(function () {
    if (selectedCity === null) return;

    let ignore = false;

    async function loadForecast() {
      try {
        // Use the chosen result's coordinates because different cities can share a name.
        const nextForecast = await cityForecast(selectedCity.latitude, selectedCity.longitude);
        if (ignore) return;

        setForecast(nextForecast);
        // Clear a previous forecast error so a successful retry can show the weather.
        setForecastError(null);

        console.log(nextForecast);
      } catch (error) {
        if (ignore) return;
        setForecastError(error);
      }
    }

    loadForecast();

    // When the selection changes, skip any result or error from this older request.
    return function () {
      ignore = true;
    };
  }, [selectedCity]);

  return (
    <>
      <header className="site-header">
          <div className="site-header-inner">
              <h1 className="site-brand">WeatherHelp</h1>

              {/* The setSelectedCity prop points to handleCityChange, which receives the chosen place. */}
              <CitySearchBar
                citySearchError={citySearchError}
                setSelectedCity={handleCityChange}
                setCitySearchError={setCitySearchError}
              />
          </div>
      </header>

      <main className="weather-page">
        {/* Show the request error or pass the city and its loaded forecast to the panel. */}
        {forecastError ? (
          <p role="alert">Unable to load the forecast. Try again.</p>
        ) : (
          forecast && <TodaysWeatherPanel selectedCity={selectedCity} forecast={forecast} />
        )}
      </main>
    </>
  );
}

export default App
