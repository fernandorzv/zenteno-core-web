import { seeded } from '../../utils/random'
import styles from './CtaBurst.module.css'

/*
 * Radial "core" illustration for the closing CTA: a bright centre with rays
 * to connected nodes. On desktop the Zenteno Core mark is the centre; on
 * phones the centre sits behind the CTA button (see CtaSection).
 */

type SceneOptions = {
  id: string
  width: number
  height: number
  cx: number
  cy: number
  seed: number
  nodes: number
  rMin: number
  rMax: number
  rays: number
  dust: number
  coreR: number
  /** Angular range of rays and nodes, in radians (0 = right, clockwise). */
  from?: number
  to?: number
  squash?: number
}

type Point = { x: number; y: number }
type Node = Point & { d: number }

function buildScene(o: SceneOptions) {
  const rand = seeded(o.seed)
  const between = (a: number, b: number) => a + (b - a) * rand()
  const from = o.from ?? 0
  const to = o.to ?? Math.PI * 2
  const squash = o.squash ?? 0.82
  const reach = Math.max(o.width, o.height) * 1.1

  const rays: Point[] = Array.from({ length: o.rays }, (_, i) => {
    const a = from + ((to - from) * (i + 0.5)) / o.rays + between(-0.1, 0.1)
    return { x: o.cx + reach * Math.cos(a), y: o.cy + reach * Math.sin(a) }
  })

  const nodes: Node[] = Array.from({ length: o.nodes }, (_, i) => {
    const a = from + ((to - from) * (i + 0.5)) / o.nodes + between(-0.18, 0.18)
    const d = between(o.rMin, o.rMax)
    return {
      x: o.cx + d * Math.cos(a),
      y: o.cy + d * Math.sin(a) * squash,
      d,
    }
  })

  const links: [Point, Point][] = []
  nodes.forEach((node, i) => {
    if (rand() < 0.75) links.push([node, nodes[(i + 1) % nodes.length]])
  })

  const secondary: Point[] = []
  nodes.forEach((node) => {
    const count = rand() < 0.5 ? 1 : 2
    for (let k = 0; k < count; k++) {
      const a = between(0, Math.PI * 2)
      const r = between(40, 95) * (o.rMax / 420)
      const p = { x: node.x + r * Math.cos(a), y: node.y + r * Math.sin(a) }
      secondary.push(p)
      links.push([node, p])
    }
  })

  const dust: (Point & { r: number; o: number })[] = []
  for (let i = 0; i < o.dust; i++) {
    // Normal distribution (Box-Muller), so the dust thickens near the core.
    const g =
      Math.sqrt(-2 * Math.log(1 - rand())) * Math.cos(2 * Math.PI * rand())
    const d = Math.abs(g) * o.rMax * 0.55
    const a = between(from, to)
    const x = o.cx + d * Math.cos(a)
    const y = o.cy + d * Math.sin(a) * squash
    if (x < 0 || x > o.width || y < 0 || y > o.height) continue
    dust.push({
      x,
      y,
      r: [0.7, 0.9, 1.1, 1.4][Math.floor(rand() * 4)],
      o: between(0.15, 0.7),
    })
  }

  const pulseDelays = nodes.map((_, i) => i * 0.9 + rand() * 0.4)
  return { ...o, rays, nodes, links, secondary, dust, pulseDelays }
}

const desktop = buildScene({
  id: 'cta-burst-d',
  width: 1440,
  height: 560,
  cx: 1040,
  cy: 280,
  seed: 4,
  nodes: 10,
  rMin: 150,
  rMax: 360,
  rays: 22,
  dust: 320,
  coreR: 30,
})

// Phones: the centre is the button, so the fan opens downwards and sideways.
const phone = buildScene({
  id: 'cta-burst-m',
  width: 420,
  height: 600,
  cx: 210,
  cy: 290,
  seed: 9,
  nodes: 7,
  rMin: 95,
  rMax: 250,
  rays: 18,
  dust: 170,
  coreR: 22,
  from: -0.55,
  to: Math.PI + 0.55,
  squash: 0.95,
})

type Scene = ReturnType<typeof buildScene>

function Burst({
  scene,
  withCore,
  className,
}: {
  scene: Scene
  withCore: boolean
  className: string
}) {
  const { id, cx, cy, rMax, coreR } = scene
  const f = (n: number) => n.toFixed(0)
  return (
    <svg
      className={className}
      viewBox={`0 0 ${scene.width} ${scene.height}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient
          id={`${id}-core`}
          cx={cx}
          cy={cy}
          r={rMax * 1.1}
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" className={styles.stopLine} stopOpacity=".55" />
          <stop offset=".18" className={styles.stopAccent} stopOpacity=".22" />
          <stop offset="1" className={styles.stopAccent} stopOpacity="0" />
        </radialGradient>
        <radialGradient
          id={`${id}-rays`}
          cx={cx}
          cy={cy}
          r={Math.max(scene.width, scene.height) * 0.8}
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" className={styles.stopBright} stopOpacity=".55" />
          <stop offset=".55" className={styles.stopLine} stopOpacity=".08" />
          <stop offset="1" className={styles.stopLine} stopOpacity="0" />
        </radialGradient>
        <radialGradient
          id={`${id}-spokes`}
          cx={cx}
          cy={cy}
          r={rMax * 1.05}
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" className={styles.stopBright} stopOpacity=".9" />
          <stop offset="1" className={styles.stopLine} stopOpacity=".15" />
        </radialGradient>
        <filter
          id={`${id}-glow`}
          x="-100%"
          y="-100%"
          width="300%"
          height="300%"
        >
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <circle cx={cx} cy={cy} r={rMax * 1.1} fill={`url(#${id}-core)`} />
      <g className={styles.rays} stroke={`url(#${id}-rays)`}>
        {scene.rays.map((p, i) => (
          <line key={i} x1={cx} y1={cy} x2={f(p.x)} y2={f(p.y)} />
        ))}
      </g>
      <g className={styles.dust}>
        <g
          className={styles.spin}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        >
          {scene.dust.map((p, i) => (
            <circle
              key={i}
              cx={f(p.x)}
              cy={f(p.y)}
              r={p.r}
              opacity={p.o.toFixed(2)}
            />
          ))}
        </g>
      </g>
      <g className={styles.links}>
        {scene.links.map(([a, b], i) => (
          <line key={i} x1={f(a.x)} y1={f(a.y)} x2={f(b.x)} y2={f(b.y)} />
        ))}
      </g>
      <g className={styles.spokes} stroke={`url(#${id}-spokes)`}>
        {scene.nodes.map((p, i) => (
          <line key={i} x1={cx} y1={cy} x2={f(p.x)} y2={f(p.y)} />
        ))}
      </g>
      <g>
        {scene.nodes.map((p, i) => (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={f(p.x)}
            y2={f(p.y)}
            pathLength={1}
            className={styles.pulse}
            style={{ animationDelay: `${scene.pulseDelays[i].toFixed(1)}s` }}
          />
        ))}
      </g>
      <g className={styles.secondary}>
        {scene.secondary.map((p, i) => (
          <circle key={i} cx={f(p.x)} cy={f(p.y)} r="1.6" />
        ))}
      </g>
      <g filter={`url(#${id}-glow)`}>
        {scene.nodes.map((p, i) => (
          <g key={i} transform={`translate(${f(p.x)} ${f(p.y)})`}>
            <circle
              r={(coreR * 0.38).toFixed(1)}
              className={styles.halo}
              style={{ animationDelay: `${(i * 0.7).toFixed(1)}s` }}
            />
            <circle
              r={(2.2 + (1 - p.d / rMax) * 2.4).toFixed(1)}
              className={styles.node}
            />
          </g>
        ))}
      </g>
      {withCore && (
        <>
          <circle cx={cx} cy={cy} r={coreR * 2.1} className={styles.ring} />
          <circle
            cx={cx}
            cy={cy}
            r={coreR * 2.1}
            className={`${styles.ring} ${styles.ringLate}`}
          />
          <circle
            cx={cx}
            cy={cy}
            r={coreR * 1.35}
            className={styles.coreGlow}
          />
          <circle cx={cx} cy={cy} r={coreR} className={styles.coreDisc} />
          <image
            href="/apple-touch-icon.png"
            x={cx - coreR * 0.78}
            y={cy - coreR * 0.78}
            width={coreR * 1.56}
            height={coreR * 1.56}
          />
        </>
      )}
    </svg>
  )
}

/** Full-card layer: background, grain and the desktop burst. */
export function CtaBurstBackdrop() {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      <Burst scene={desktop} withCore className={styles.desktop} />
    </div>
  )
}

/** Phone-only burst, centred on the element it is placed next to. */
export function CtaBurstPhone() {
  return <Burst scene={phone} withCore={false} className={styles.phone} />
}
