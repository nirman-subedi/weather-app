const CLOUD_LAYOUT = [
  { side: 'left', top: '8%', scale: 0.8, delay: 0, depth: 'far' },
  { side: 'left', top: '28%', scale: 1.1, delay: 3, depth: 'near' },
  { side: 'left', top: '55%', scale: 0.65, delay: 6, depth: 'far' },
  { side: 'left', top: '74%', scale: 0.95, delay: 1.5, depth: 'mid' },
  { side: 'right', top: '14%', scale: 0.9, delay: 2, depth: 'mid' },
  { side: 'right', top: '38%', scale: 1.15, delay: 5, depth: 'near' },
  { side: 'right', top: '62%', scale: 0.7, delay: 4, depth: 'far' },
  { side: 'right', top: '80%', scale: 0.85, delay: 0.5, depth: 'mid' }
]

function Cloud({ side, top, scale, delay, depth, speedFactor }) {
  const baseDuration = depth === 'near' ? 22 : depth === 'mid' ? 34 : 48
  const duration = baseDuration / speedFactor

  const style = {
    top,
    animationDuration: `${duration}s`,
    animationDelay: `${delay}s`,
    '--s': scale
  }

  return (
    <svg
      className={`cloud cloud-${side} cloud-${depth}`}
      style={style}
      viewBox="0 0 200 90"
      width="200"
      height="90"
      aria-hidden="true"
    >
      <ellipse cx="60" cy="55" rx="55" ry="30" />
      <ellipse cx="105" cy="40" rx="45" ry="34" />
      <ellipse cx="150" cy="58" rx="48" ry="26" />
      <ellipse cx="95" cy="65" rx="70" ry="22" />
    </svg>
  )
}

function RainLayer({ intensity }) {
  const drops = Array.from({ length: intensity }, (_, i) => i)

  return (
    <div className="rain-layer" aria-hidden="true">
      {drops.map((i) => {
        const left = (i * 137.5) % 100
        const duration = 0.5 + ((i * 37) % 40) / 100
        const delay = ((i * 53) % 100) / 100
        return (
          <span
            key={i}
            className="raindrop"
            style={{
              left: `${left}%`,
              animationDuration: `${duration}s`,
              animationDelay: `${delay}s`
            }}
          />
        )
      })}
    </div>
  )
}

export default function SkyBackground({ weatherType = 'clear', windy = false }) {
  const speedFactor = windy ? 2.2 : 1

  return (
    <div className={`sky sky-${weatherType}`}>
      <div className="sky-gradient" />
      {weatherType === 'clear' && <div className="sun-glow" aria-hidden="true" />}
      {weatherType === 'clear' && (
        <div className="sun" aria-hidden="true">
          <div className="sun-core" />
          <div className="sun-rays" />
        </div>
      )}

      <div className="cloud-field">
        {CLOUD_LAYOUT.map((cloud, index) => (
          <Cloud key={index} {...cloud} speedFactor={speedFactor} />
        ))}
      </div>

      {weatherType === 'rainy' && <RainLayer intensity={70} />}
      {weatherType === 'snowy' && <RainLayer intensity={40} />}

      {windy && <div className="wind-lines" aria-hidden="true" />}
    </div>
  )
}
