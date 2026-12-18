// The browser sends this search directly to Open-Meteo.
// Geocoding turns a city name into matching locations and coordinates.
const OPEN_METEO_GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";

// CitySearchBar sends the trimmed text after the search timer runs.
const searchCities = async (cityName) => {

    // Encode the text so the API reads spaces and special characters as part of the search.
    const url = `${OPEN_METEO_GEOCODING_URL}?name=${encodeURIComponent(cityName)}&language=en&format=json`;

    // Wait for the geocoding response without blocking the page.
    const response = await fetch(url);
    
    // Throw on HTTP errors so React can display a request error.
    if (!response.ok) {
        throw new Error(`Open Meteo requested failed: ${response.status}`)
    }

    // Read the JSON response. CitySearchBar uses its results list for the dropdown.
    return await response.json();
};

export default searchCities
