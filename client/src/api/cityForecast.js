// Browser requests go directly to Open-Meteo's forecast endpoint.
const OPEN_METEO_FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

// App reads the coordinates from selectedCity and passes them to this function.
const cityForecast = async (latitude, longitude) => {

    // Request weather codes and a day/night flag for future icons in both parts of the panel.
    // The daily request gives today's high and low. The hourly request includes the
    // current hour and the next 24 hours. Open-Meteo returns temperatures in Fahrenheit and wind in mph.
    // timezone=auto asks for local times for the chosen coordinates.
    const url = `${OPEN_METEO_FORECAST_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,weather_code,is_day&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,is_day&temperature_unit=fahrenheit&forecast_hours=25&timezone=auto&daily=temperature_2m_max,temperature_2m_min&forecast_days=1&wind_speed_unit=mph`;

    // Wait for the weather service's HTTP response.
    const response = await fetch(url);

    // Throw on HTTP errors so React can display a request error.
    if (!response.ok) {
        throw new Error(`Open Meteo requested failed: ${response.status}`)
    }

    // Read the JSON response. App saves it as forecast, and the weather panel uses it.
    return await response.json();
}

export default cityForecast
