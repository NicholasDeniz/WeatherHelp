export default function HourlyForecast(props) {
    // TodaysWeatherPanel passes the forecast object as a prop.
    const forecast = props.forecast;
    // The Now tile uses the current reading and its unit.
    const currentTemperature = forecast.current.temperature_2m;
    const currentUnit = forecast.current_units.temperature_2m;
    const hourlyUnit = forecast.hourly_units.temperature_2m;
    // slice starts at index 1 and stops before index 25. Skipping index 0 leaves the next 24 hours.
    const nextTimes = forecast.hourly.time.slice(1, 25);

    const hourFormatter = new Intl.DateTimeFormat('en-US', {
        hour: 'numeric',
        timeZone: 'UTC',
    });

    return (
        <div className="hourly-forecast">
            <h3>Today, hour by hour</h3>

            {/* tabIndex={0} lets someone reach the scrolling list by pressing Tab. */}
            <ul className="hourly-forecast-list" role="list" tabIndex={0} aria-label="Hourly forecast">
                <li className="hourly-forecast-item">
                    <span className="hourly-forecast-time">Now</span>
                    <strong>{currentTemperature}{currentUnit}</strong>
                </li>

                {/* map makes one list item for each upcoming time. */}
                {nextTimes.map(function (time, index) {
                    // After slice skips the current hour, the first time in this list has index 0.
                    // Add 1 to look up that time's temperature at index 1 in the original list.
                    const forecastIndex = index + 1;
                    const temperature = forecast.hourly.temperature_2m[forecastIndex];
                    // Read and format the local clock digits as UTC to display the hour as sent.
                    const hour = new Date(time + 'Z');
                    const hourLabel = hourFormatter.format(hour);

                    return (
                        <li className="hourly-forecast-item" key={time}>
                            <span className="hourly-forecast-time">{hourLabel}</span>
                            <strong>{temperature}{hourlyUnit}</strong>
                        </li>
                    );
                })}
            </ul>
        </div>
    )
}