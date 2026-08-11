import { useEffect, useState } from 'react'
import SkyBackground from '../components/SkyBackground.jsx'
import CitySelect, { CITIES } from '../components/CitySelect.jsx'
import WeatherCard from '../components/WeatherCard.jsx'
import { fetchCurrentWeather, classifyWeather, isWindy } from '../api/weather.js'

const DEFAULT_CITY_ID = 'kathmandu'

export default function Home() {
  const [cityId, setCityId] = useState(DEFAULT_CITY_ID)
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    const city = CITIES.find((c) => c.id === cityId)

    setLoading(true)
    setError(null)

    fetchCurrentWeather(city.query)
      .then((data) => {
        if (!cancelled) {
          setWeather(data)
          setLoading(false)
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message)
          setLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [cityId])

  const weatherType = classifyWeather(weather)
  const windy = isWindy(weather)

  return (
    <div className="page page-home">
      <SkyBackground weatherType={weatherType} windy={windy} />

      <div className="home-content">
        <section className="hero-copy">
          <p className="eyebrow">Live conditions, four Nepali towns and beyond</p>
          <h1>Know the sky before you step outside</h1>
          <p className="hero-sub">
            SkyWatch Nepal pulls live readings for temperature, humidity and conditions,
            then lets the whole page breathe with them, sun, cloud or storm.
          </p>
        </section>

        <section className="dashboard" aria-label="Weather dashboard">
          <CitySelect value={cityId} onChange={setCityId} disabled={loading} />
          <WeatherCard weather={weather} loading={loading} error={error} />
        </section>
      </div>
    </div>
  )
}
