const BASE_URL = 'https://api.weatherapi.com/v1/current.json'

export async function fetchCurrentWeather(city) {
  const apiKey = import.meta.env.VITE_WEATHER_API_KEY

  if (!apiKey) {
    throw new Error('Missing VITE_WEATHER_API_KEY. Add it to your .env file.')
  }

  const url = `${BASE_URL}?key=${apiKey}&q=${encodeURIComponent(city)}&aqi=no`
  const response = await fetch(url)

  if (!response.ok) {
    const body = await response.json().catch(() => null)
    const message = body?.error?.message || `Weather request failed (${response.status})`
    throw new Error(message)
  }

  const data = await response.json()

  return {
    city: data.location.name,
    region: data.location.region,
    country: data.location.country,
    localTime: data.location.localtime,
    tempC: data.current.temp_c,
    tempF: data.current.temp_f,
    feelsLikeC: data.current.feelslike_c,
    feelsLikeF: data.current.feelslike_f,
    humidity: data.current.humidity,
    condition: data.current.condition.text,
    icon: data.current.condition.icon,
    windKph: data.current.wind_kph,
    isDay: data.current.is_day === 1,
    uv: data.current.uv
  }
}

export function classifyWeather(weather) {
  if (!weather) return 'clear'

  const text = weather.condition.toLowerCase()

  if (text.includes('thunder') || text.includes('rain') || text.includes('drizzle')) {
    return 'rainy'
  }
  if (text.includes('snow') || text.includes('sleet') || text.includes('ice')) {
    return 'snowy'
  }
  if (text.includes('cloud') || text.includes('overcast') || text.includes('mist') || text.includes('fog')) {
    return 'cloudy'
  }
  if (text.includes('sun') || text.includes('clear')) {
    return 'clear'
  }
  return 'cloudy'
}

export function isWindy(weather) {
  return Boolean(weather && weather.windKph >= 20)
}
