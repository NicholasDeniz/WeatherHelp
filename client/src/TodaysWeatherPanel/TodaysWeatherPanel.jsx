import CurrentWeather from './CurrentWeather.jsx'
import HourlyForecast from './HourlyForecast.jsx'

export default function TodaysWeatherPanel(props) {
    // App passes selectedCity for the place and forecast for the weather response.
    const selectedCity = props.selectedCity;
    const forecast = props.forecast;

    return(
        <section className="forecast-column">
            {/* CurrentWeather uses the city for the heading. Both sections use the forecast. */}
            <CurrentWeather selectedCity={selectedCity} forecast={forecast} />
            <HourlyForecast forecast={forecast} />
        </section>
    )
}