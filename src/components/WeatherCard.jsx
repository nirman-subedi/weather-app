import { usePreferences } from '../context/PreferencesContext.jsx'

export default function WeatherCard({ weather, loading, error }) {
  const { unit } = usePreferences()

  if (loading) {
    return (
      <div className="weather-card weather-card-loading">
        <div className="spinner" aria-hidden="true" />
        <p>Fetching live conditions…</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="weather-card weather-card-error" role="alert">
        <p>Could not load weather data.</p>
        <p className="weather-card-error-detail">{error}</p>
      </div>
    )
  }

  if (!weather) return null

  const temp = unit === 'C' ? Math.round(weather.tempC) : Math.round(weather.tempF)
  const feelsLike = unit === 'C' ? Math.round(weather.feelsLikeC) : Math.round(weather.feelsLikeF)

  return (
    <div className="weather-card">
      <div className="weather-card-top">
        <div>
          <h2 className="weather-city">{weather.city}</h2>
          <p className="weather-region">
            {weather.region ? `${weather.region}, ` : ''}
            {weather.country}
          </p>
        </div>
        <img src={weather.icon} alt={weather.condition} className="weather-icon" />
      </div>

      <div className="weather-temp-row">
        <span className="weather-temp">
          {temp}
          <span className="weather-temp-unit">°{unit}</span>
        </span>
        <span className="weather-condition">{weather.condition}</span>
      </div>

      <div className="weather-metrics">
        <div className="weather-metric">
          <span className="weather-metric-label">Feels like</span>
          <span className="weather-metric-value">
            {feelsLike}°{unit}
          </span>
        </div>
        <div className="weather-metric">
          <span className="weather-metric-label">Humidity</span>
          <span className="weather-metric-value">{weather.humidity}%</span>
        </div>
        <div className="weather-metric">
          <span className="weather-metric-label">Wind</span>
          <span className="weather-metric-value">{weather.windKph} km/h</span>
        </div>
        <div className="weather-metric">
          <span className="weather-metric-label">UV Index</span>
          <span className="weather-metric-value">{weather.uv}</span>
        </div>
      </div>

      <p className="weather-updated">Local time: {weather.localTime}</p>
    </div>
  )
}
