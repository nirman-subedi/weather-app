const STACK = [
  { name: 'React 18', role: 'Component-driven UI and state management' },
  { name: 'React Router 6', role: 'Client-side routing between Home, About and Contact' },
  { name: 'Vite', role: 'Development server and production bundler' },
  { name: 'WeatherAPI.com', role: 'Live current-conditions data over REST' },
  { name: 'Browser Local Storage', role: 'Persists the temperature unit preference' },
  { name: 'Plain CSS', role: 'Animated sky, clouds, sun glow and rain layers' }
]

export default function About() {
  return (
    <div className="page page-static">
      <div className="static-hero">
        <p className="eyebrow">About this build</p>
        <h1>A small weather dashboard, built to react</h1>
        <p>
          SkyWatch Nepal is a client-side single page application that treats the
          background as part of the data. Instead of a plain card of numbers, the
          sky itself shifts with the reading, clear skies bring out the sun, clouds
          drift faster in the wind, and rain falls across the screen when the
          forecast calls for it.
        </p>
      </div>

      <div className="stack-grid">
        {STACK.map((item) => (
          <div className="stack-card" key={item.name}>
            <h3>{item.name}</h3>
            <p>{item.role}</p>
          </div>
        ))}
      </div>

      <div className="static-hero">
        <h2>How the routing works</h2>
        <p>
          Every route lives under a single shared <code>Navbar</code>, and
          <code>react-router-dom</code> swaps only the page body, so moving between
          Home, About and Contact never triggers a full browser reload.
        </p>
      </div>
    </div>
  )
}
