import styles from './IntroWave.module.css'

/*
 * "Data wave" texture for interior page headers: an irregular mesh that
 * undulates like terrain, with cyan nodes on the crests. The wave repeats
 * every PERIOD units so the drift animation loops without a seam.
 */

const PERIOD = 720
const WIDTH = 1440
const HEIGHT = 260
const STEP = 36
const ROWS = 8

const mod = (n: number, m: number) => ((n % m) + m) % m

// Deterministic jitter that also repeats every PERIOD.
function jitter(x: number, z: number, k: number) {
  const u = mod(x, PERIOD) * 12.9898 + z * 78.233 + k * 37.719
  return mod(Math.sin(u) * 43758.5453, 1) * 2 - 1
}

const baseY = (z: number) => 34 + (z / (ROWS - 1)) ** 1.25 * 206
const amplitude = (z: number) => 10 + z * 4.6
const height = (x: number, z: number) => {
  const t = (2 * Math.PI * x) / PERIOD
  return (
    amplitude(z) *
    (Math.sin(t + z * 0.5) +
      0.5 * Math.sin(3 * t + z * 1.3 + 1) +
      0.25 * Math.sin(5 * t - z * 0.8))
  )
}

function point(x: number, z: number): [number, number] {
  return [
    x + jitter(x, z, 1) * 11,
    baseY(z) - height(x, z) + jitter(x, z, 2) * 7,
  ]
}

const xs: number[] = []
for (let x = -STEP; x < WIDTH + PERIOD + STEP; x += STEP) xs.push(x)
const lastX = xs[xs.length - 1]
const fmt = ([x, y]: [number, number]) => `${x.toFixed(0)} ${y.toFixed(1)}`
const depth = (z: number) => z / (ROWS - 1)

const rows = Array.from({ length: ROWS }, (_, z) => ({
  d: `M${xs.map((x) => fmt(point(x, z))).join(' L')}`,
  opacity: 0.1 + 0.22 * depth(z),
}))

const links = Array.from({ length: ROWS - 1 }, (_, z) => {
  let d = ''
  for (const x of xs) {
    const a = fmt(point(x, z))
    if (jitter(x, z, 3) > 0.1) d += `M${a}L${fmt(point(x, z + 1))}`
    if (x + STEP <= lastX) d += `M${a}L${fmt(point(x + STEP, z + 1))}`
  }
  return { d, opacity: 0.07 + 0.18 * depth(z) }
})

const nodes = Array.from({ length: ROWS }, (_, z) =>
  (z < 4 ? xs.filter((_, i) => i % 2 === 0) : xs).map((x) => {
    const [cx, cy] = point(x, z)
    return { cx, cy, r: 0.9 + z * 0.12, opacity: 0.25 + 0.45 * depth(z) }
  }),
).flat()

const picks: [number, number][] = [
  [108, 3],
  [360, 5],
  [576, 2],
]
const bright: { x: number; y: number; delay: number }[] = []
for (let base = -PERIOD; base < WIDTH + PERIOD; base += PERIOD) {
  picks.forEach(([x, z], i) => {
    const X = base + x
    if (X < -STEP || X > WIDTH + PERIOD) return
    const [px, py] = point(X, z)
    bright.push({ x: px, y: py, delay: (i * 1.6) % 6 })
  })
}

const bokeh = [
  { left: 72, top: 58, size: 90, delay: 0 },
  { left: 88, top: 30, size: 60, delay: 2 },
  { left: 18, top: 70, size: 70, delay: 4 },
  { left: 48, top: 82, size: 50, delay: 1 },
  { left: 95, top: 75, size: 80, delay: 3 },
]

export function IntroWave() {
  return (
    <div className={styles.layer} aria-hidden="true">
      <div className={styles.dots} />
      {bokeh.map((b, i) => (
        <span
          key={i}
          className={styles.bokeh}
          style={{
            left: `${b.left}%`,
            top: `${b.top}%`,
            width: b.size,
            height: b.size,
            animationDelay: `${b.delay}s`,
          }}
        />
      ))}
      <svg
        className={styles.wave}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="xMidYMax slice"
        focusable="false"
      >
        <g className={styles.drift}>
          <g className={styles.lines}>
            {rows.map((row, i) => (
              <path key={`r${i}`} d={row.d} opacity={row.opacity.toFixed(2)} />
            ))}
            {links.map((link, i) => (
              <path
                key={`l${i}`}
                d={link.d}
                opacity={link.opacity.toFixed(2)}
              />
            ))}
          </g>
          <g className={styles.nodes}>
            {nodes.map((n, i) => (
              <circle
                key={i}
                cx={n.cx.toFixed(0)}
                cy={n.cy.toFixed(1)}
                r={n.r.toFixed(2)}
                opacity={n.opacity.toFixed(2)}
              />
            ))}
          </g>
          {bright.map((b, i) => (
            <g
              key={i}
              transform={`translate(${b.x.toFixed(0)} ${b.y.toFixed(1)})`}
            >
              <circle
                r="8"
                className={styles.halo}
                style={{ animationDelay: `${b.delay.toFixed(1)}s` }}
              />
              <circle r="2.6" className={styles.core} />
            </g>
          ))}
        </g>
      </svg>
    </div>
  )
}
