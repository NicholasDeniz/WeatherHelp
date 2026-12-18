export default function CurrentWeather(props) {
    // Expand this log in the browser console to see the data the component received.
    console.log('CurrentWeather props', props);
    // place is the local name for props.selectedCity, which has the city and region.
    const place = props.selectedCity;
    const forecast = props.forecast;

    // admin1 is the state's or region's name. Add the comma only if that name is present.
    let cityName = place.name;
    if (place.admin1) {
        cityName = cityName + ', ' + place.admin1;
    }

    // current holds the readings. current_units holds the labels for Fahrenheit and mph.
    const temperature = forecast.current.temperature_2m;
    const temperatureUnit = forecast.current_units.temperature_2m;
    const windSpeed = forecast.current.wind_speed_10m;
    const windUnit = forecast.current_units.wind_speed_10m;

    // Open-Meteo supplies the city's local clock time. Z makes Date read those digits as UTC.
    // Using UTC again in the formatter preserves those digits when showing the city's time.
    const readingTime = new Date(forecast.current.time + 'Z');
    const dateFormatter = new Intl.DateTimeFormat('en-US', {
        // The weekday option spells out the day of the week, such as Friday.
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        timeZone: 'UTC',
    });
    const dateAndTime = dateFormatter.format(readingTime);

    // Start with a fallback. The number check still shows a reading of 0 when the wind is calm.
    let windText = 'Unavailable';
    if (typeof windSpeed === 'number') {
        windText = windSpeed + ' ' + windUnit;
    }

    let highAndLow = '';

    // The daily section contains the highs and lows for whole calendar days.
    if (forecast.daily) {
        // Take the city's date from the part of the timestamp before T.
        const localDate = forecast.current.time.split('T')[0];
        // The date, high, and low arrays use the same index for each day.
        const dayIndex = forecast.daily.time.indexOf(localDate);
        const high = forecast.daily.temperature_2m_max[dayIndex];
        const low = forecast.daily.temperature_2m_min[dayIndex];

        // If the date is missing, indexOf returns -1 and the two lookups give undefined.
        // Round and display the high and low only when both are valid numbers.
        if (Number.isFinite(high) && Number.isFinite(low)) {
            highAndLow = 'High ' + Math.round(high) + '° / Low ' + Math.round(low) + '°';
        }
    }

    return (
        <header>
            <h2 className="forecast-city">{cityName}</h2>
            <p className="forecast-date">Forecast as of {dateAndTime}</p>

            {/* React uses className to give an element a class that a CSS rule can match. */}
            <div className="current-weather-panel">
                <div>
                    <p className="current-weather-label">Current weather</p>
                    <p className="current-weather-temperature">
                        {temperature}{temperatureUnit}
                    </p>
                    {/* An empty highAndLow string keeps this paragraph hidden. */}
                    {highAndLow && <p className="current-weather-range">{highAndLow}</p>}
                </div>

                <div>
                    <p className="current-weather-label">Wind</p>
                    <p>{windText}</p>
                </div>
            </div>
        </header>
    )
   
}