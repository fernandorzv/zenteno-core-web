import { useEffect, useRef } from 'react'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { seeded } from '../../utils/random'
import styles from './HeroOrbit.module.css'

/*
 * Background illustration for the home hero: an orbital system that sits
 * behind the message at low opacity, plus a dot field that goes from
 * scattered (left) to ordered (right). Geometry is computed once here so
 * the markup stays declarative.
 */

const CX = 400
const CY = 400
const TILT = (-18 * Math.PI) / 180
const RATIO = 0.4
const ORBITS = [118, 206, 296]

function point(r: number, t: number): [number, number] {
  const x = r * Math.cos(t)
  const y = r * RATIO * Math.sin(t)
  return [
    CX + x * Math.cos(TILT) - y * Math.sin(TILT),
    CY + x * Math.sin(TILT) + y * Math.cos(TILT),
  ]
}

const fmt = ([x, y]: [number, number]) => `${x.toFixed(1)} ${y.toFixed(1)}`

function ellipsePath(r: number, start: number, steps = 120): string {
  const pts = Array.from({ length: steps + 1 }, (_, i) =>
    fmt(point(r, start + (2 * Math.PI * i) / steps)),
  )
  return `M${pts.join(' L')}Z`
}

const ticks = ORBITS.flatMap((r) =>
  Array.from({ length: 48 }, (_, k) => {
    const t = (2 * Math.PI * k) / 48
    const [x1, y1] = point(r, t)
    const [x2, y2] = point(r + (k % 4 === 0 ? 5 : 2.5), t)
    return { x1, y1, x2, y2 }
  }),
)

// Transfer orbit from the inner orbit to the outer one, with its focus at the centre.
const transfer = (() => {
  const a = (ORBITS[0] + ORBITS[2]) / 2
  const c = a - ORBITS[0]
  const b = Math.sqrt(a * a - c * c)
  const pts: [number, number][] = Array.from({ length: 81 }, (_, i) => {
    const t = Math.PI - (Math.PI * i) / 80
    const x = c + a * Math.cos(t)
    const y = -b * Math.sin(t) * RATIO
    return [
      CX + x * Math.cos(TILT) - y * Math.sin(TILT),
      CY + x * Math.sin(TILT) + y * Math.cos(TILT),
    ]
  })
  return {
    d: `M${pts.map(fmt).join(' L')}`,
    start: pts[0],
    end: pts[pts.length - 1],
  }
})()

const satellites = [
  { r: ORBITS[0], start: 0.6, dur: 180, size: 2.6 },
  { r: ORBITS[1], start: 2.4, dur: 260, size: 3 },
  { r: ORBITS[2], start: 4.1, dur: 340, size: 3.4 },
].map((s) => ({ ...s, d: ellipsePath(s.r, s.start) }))

const FIELD_W = 1440
const FIELD_H = 640
const STEP = 30

const field = (() => {
  const rand = seeded(7)
  const cols = FIELD_W / STEP
  const dots: { x: number; y: number; r: number; o: number }[] = []
  const pulses: { x: number; y: number; delay: number }[] = []
  for (let j = 0; j <= FIELD_H / STEP; j++) {
    for (let i = 0; i <= cols; i++) {
      const u = i / cols
      const jitter = (1 - u) ** 1.6 * 14
      const x = i * STEP + 15 + (rand() * 2 - 1) * jitter
      const y = j * STEP + 10 + (rand() * 2 - 1) * jitter
      if (u < 0.5 && rand() < (0.5 - u) * 1.1) continue
      dots.push({ x, y, r: 1.1 + 0.5 * u, o: 0.1 + 0.55 * u ** 1.3 })
      if (u > 0.62 && rand() < 0.035) pulses.push({ x, y, delay: rand() * 6 })
    }
  }
  return { dots, pulses }
})()

export function HeroOrbit() {
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const orbitRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = orbitRef.current
    if (!svg) return
    if (reduced) {
      svg.pauseAnimations()
    } else {
      svg.unpauseAnimations()
    }
  }, [reduced])

  return (
    <div className={styles.layer} aria-hidden="true">
      <div className={styles.glow} />
      <svg
        className={styles.field}
        viewBox={`0 0 ${FIELD_W} ${FIELD_H}`}
        preserveAspectRatio="xMaxYMid slice"
        focusable="false"
      >
        <g className={styles.dots}>
          {field.dots.map((d, i) => (
            <circle
              key={i}
              cx={d.x.toFixed(0)}
              cy={d.y.toFixed(0)}
              r={d.r.toFixed(1)}
              opacity={d.o.toFixed(2)}
            />
          ))}
        </g>
        <g className={styles.pulses}>
          {field.pulses.map((p, i) => (
            <circle
              key={i}
              cx={p.x.toFixed(0)}
              cy={p.y.toFixed(0)}
              r="2.2"
              style={{ animationDelay: `${p.delay.toFixed(1)}s` }}
            />
          ))}
        </g>
      </svg>
      <svg
        ref={orbitRef}
        className={styles.orbit}
        viewBox="0 0 800 800"
        focusable="false"
      >
        <defs>
          <radialGradient id="hero-orbit-core" r=".5">
            <stop offset="0" className={styles.coreStop} stopOpacity=".22" />
            <stop offset="1" className={styles.coreStop} stopOpacity="0" />
          </radialGradient>
          <filter
            id="hero-orbit-glow"
            x="-200%"
            y="-200%"
            width="500%"
            height="500%"
          >
            <feGaussianBlur stdDeviation="4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient
            id="hero-orbit-transfer"
            gradientUnits="userSpaceOnUse"
            x1={transfer.start[0]}
            y1={transfer.start[1]}
            x2={transfer.end[0]}
            y2={transfer.end[1]}
          >
            <stop offset="0" className={styles.lineStop} stopOpacity=".08" />
            <stop offset="1" className={styles.brightStop} stopOpacity=".45" />
          </linearGradient>
        </defs>
        <circle cx={CX} cy={CY} r="230" fill="url(#hero-orbit-core)" />
        <g className={styles.orbits}>
          {ORBITS.map((r, i) => (
            <ellipse
              key={r}
              cx={CX}
              cy={CY}
              rx={r}
              ry={r * RATIO}
              transform={`rotate(-18 ${CX} ${CY})`}
              pathLength={1}
              className={`${styles.ring} ${styles[`ring${i}`]}`}
            />
          ))}
        </g>
        <g className={styles.ticks}>
          {ticks.map((t, i) => (
            <line
              key={i}
              x1={t.x1.toFixed(1)}
              y1={t.y1.toFixed(1)}
              x2={t.x2.toFixed(1)}
              y2={t.y2.toFixed(1)}
            />
          ))}
        </g>
        <path
          d={`M${CX - 330} ${CY} H${CX + 330} M${CX} ${CY - 150} V${CY + 150}`}
          className={styles.axis}
        />
        <path id="hero-orbit-path" d={transfer.d} className={styles.transfer} />
        <g className={styles.satellites}>
          {satellites.map((s) => (
            <circle key={s.r} r={s.size}>
              <animateMotion
                dur={`${s.dur}s`}
                repeatCount="indefinite"
                path={s.d}
              />
            </circle>
          ))}
        </g>
        <circle
          cx={transfer.start[0]}
          cy={transfer.start[1]}
          r="3"
          className={styles.node}
        />
        <circle
          cx={transfer.end[0]}
          cy={transfer.end[1]}
          r="4"
          className={styles.nodeEnd}
        />
        <circle r="4" className={styles.ship} filter="url(#hero-orbit-glow)">
          <animateMotion
            dur="12s"
            begin="1.6s"
            repeatCount="indefinite"
            keyPoints="0;0;1;1"
            keyTimes="0;.15;.7;1"
            calcMode="linear"
          >
            <mpath href="#hero-orbit-path" />
          </animateMotion>
        </circle>
        <circle cx={CX} cy={CY} r="36" className={styles.glass} />
        <image
          href="/apple-touch-icon.png"
          x={CX - 26}
          y={CY - 26}
          width="52"
          height="52"
          className={styles.mark}
        />
      </svg>
      <div className={styles.scrim} />
    </div>
  )
}
