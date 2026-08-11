# SkyWatch Nepal

A responsive, client-side multi-page weather dashboard built with React, React
Router and Vite. The homepage fetches live weather for Kathmandu, Pokhara,
Hetauda, Sindhuli, Dubai and Tokyo, then animates the whole page, sky colour,
drifting clouds, sun glow and rain, to match the reported conditions.

## Why WeatherAPI.com

The app calls [WeatherAPI.com](https://www.weatherapi.com/)'s
`current.json` endpoint instead of Open-Meteo. WeatherAPI.com was chosen
because it returns a single response containing temperature (in both Celsius
and Fahrenheit), humidity, a human-readable condition string ("Patchy rain
possible", "Sunny", etc.), wind speed and a condition icon in one call, which
keeps the client-side fetching logic small while still giving enough detail
to drive the animated sky. It also has a free tier that is generous enough
for local development and classroom use.

## Requirements

- Node.js 18 or newer
- npm 9 or newer
- A free WeatherAPI.com account and API key

## Local setup

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_WEATHER_API_KEY` | Yes | API key from your WeatherAPI.com dashboard, used to authenticate every `current.json` request. |


## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  api/weather.js            fetch + classification helpers for the REST API
  components/Navbar.jsx     shared navigation across all three routes
  components/SkyBackground.jsx   animated sky, clouds, sun and rain
  components/CitySelect.jsx controlled dropdown of five+ cities
  components/WeatherCard.jsx renders temperature, humidity and conditions
  context/PreferencesContext.jsx  Celsius/Fahrenheit toggle synced to localStorage
  hooks/useLocalStorage.js  generic localStorage-backed state hook
  pages/Home.jsx            dashboard route with the live weather engine
  pages/About.jsx           static build-stack overview
  pages/Contact.jsx         accessible contact form
```

## Notes on behaviour

- The homepage fetches Kathmandu's weather immediately on mount inside a
  `useEffect`, then re-fetches whenever a new city is selected.
- The temperature unit preference is written to `window.localStorage` on
  every change and read back on load, so it survives refreshes and restarts.
- The animated sky reacts to the live condition text: rain conditions trigger
  a falling-rain overlay and a darker gradient, wind speeds at or above
  20 km/h speed up the cloud drift animation, and clear/sunny conditions
  reveal a pulsing sun with a soft glow.
