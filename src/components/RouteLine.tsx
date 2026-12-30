import { useEffect, useState, type RefObject } from 'react'
import styles from './RouteLine.module.css'

type RouteGeometry = {
  width: number
  height: number
  d: string
}

type RouteLineProps = {
  containerRef: RefObject<HTMLDivElement | null>
  nodeRefs: RefObject<Array<HTMLElement | null>>
}

function getOffsetCenter(el: HTMLElement, ancestor: HTMLElement) {
  let x = el.offsetWidth / 2
  let y = el.offsetHeight / 2
  let current: HTMLElement | null = el

  while (current && current !== ancestor) {
    x += current.offsetLeft
    y += current.offsetTop
    current = current.offsetParent as HTMLElement | null
  }

  return { x, y }
}

function buildCurvePath(
  points: ReadonlyArray<{ x: number; y: number }>,
): string {
  if (points.length < 3) {
    return ''
  }
  const [p0, p1, p2] = points
  const mid01 = (p0.x + p1.x) / 2
  const mid12 = (p1.x + p2.x) / 2
  const tailDx = (p2.x - p1.x) * 0.45
  const endX = p2.x + tailDx
  const endY = p2.y - 40
  const mid23 = (p2.x + endX) / 2

  return [
    `M ${p0.x.toFixed(1)} ${p0.y.toFixed(1)}`,
    `C ${mid01.toFixed(1)} ${p0.y.toFixed(1)}, ${mid01.toFixed(1)} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`,
    `C ${mid12.toFixed(1)} ${p1.y.toFixed(1)}, ${mid12.toFixed(1)} ${p2.y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`,
    `C ${mid23.toFixed(1)} ${p2.y.toFixed(1)}, ${mid23.toFixed(1)} ${endY.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}`,
  ].join(' ')
}

/** Smooth SVG route drawn behind the three ascending Modernization nodes. */
export function RouteLine({ containerRef, nodeRefs }: RouteLineProps) {
  const [geometry, setGeometry] = useState<RouteGeometry | null>(null)
  const [drawn, setDrawn] = useState(
    () => typeof IntersectionObserver === 'undefined',
  )

  useEffect(() => {
    const container = containerRef.current
    if (!container) {
      return
    }

    let cancelled = false

    const measure = () => {
      if (cancelled) {
        return
      }
      const width = container.offsetWidth
      const height = container.offsetHeight
      if (width === 0 || height === 0) {
        return
      }
      const nodes = nodeRefs.current
      if (nodes.length < 3 || nodes.some((node) => node === null)) {
        return
      }

      const points = nodes
        .slice(0, 3)
        .map((node) => getOffsetCenter(node!, container))
      const d = buildCurvePath(points)

      setGeometry((prev) =>
        prev && prev.width === width && prev.height === height && prev.d === d
          ? prev
          : { width, height, d },
      )
    }

    const observer = new ResizeObserver(measure)
    observer.observe(container)
    window.addEventListener('resize', measure)

    const rafId = window.requestAnimationFrame(measure)

    if (document.fonts) {
      void document.fonts.ready.then(measure)
    }

    return () => {
      cancelled = true
      observer.disconnect()
      window.removeEventListener('resize', measure)
      window.cancelAnimationFrame(rafId)
    }
  }, [containerRef, nodeRefs])

  useEffect(() => {
    if (drawn) {
      return
    }
    const container = containerRef.current
    if (!container) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setDrawn(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )

    observer.observe(container)
    return () => observer.disconnect()
  }, [containerRef, drawn])

  if (!geometry || !geometry.d) {
    return null
  }

  return (
    <svg
      aria-hidden="true"
      className={styles.svg}
      viewBox={`0 0 ${geometry.width} ${geometry.height}`}
      preserveAspectRatio="none"
    >
      <path
        d={geometry.d}
        fill="none"
        stroke="var(--color-border)"
        strokeWidth={1}
        strokeDasharray="3 6"
      />
      <path
        d={geometry.d}
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth={2}
        strokeLinecap="round"
        pathLength={1}
        className={[styles.accent, drawn ? styles.drawn : '']
          .filter(Boolean)
          .join(' ')}
      />
    </svg>
  )
}
