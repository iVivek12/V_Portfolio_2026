import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../lib/motion'

type P = [number, number]

/** Midpoint-displacement bolt between two points, in a 0–100 coordinate space. */
function bolt(a: P, b: P, rough: number, depth = 6): P[] {
  if (depth === 0) return [a, b]
  const m: P = [(a[0] + b[0]) / 2 + (Math.random() - 0.5) * rough, (a[1] + b[1]) / 2 + (Math.random() - 0.5) * rough * 0.4]
  return [...bolt(a, m, rough / 2, depth - 1).slice(0, -1), ...bolt(m, b, rough / 2, depth - 1)]
}
const toD = (pts: P[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(2)},${p[1].toFixed(2)}`).join('')

/** A crackling electric arc along a rail; only animates while on screen. */
export function ArcRail({ color = '#fbbf24' }: { color?: string }) {
  const ref = useRef<SVGSVGElement>(null)
  const [d, setD] = useState('')
  useEffect(() => {
    if (prefersReducedMotion() || !ref.current) return
    let id = 0
    const io = new IntersectionObserver(([e]) => {
      clearInterval(id)
      if (e.isIntersecting) id = window.setInterval(() => setD(toD(bolt([0, 50], [100, 50], 60, 6))), 90)
    })
    io.observe(ref.current)
    return () => { io.disconnect(); clearInterval(id) }
  }, [])
  return (
    <svg ref={ref} viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 -top-3 h-6 w-full" aria-hidden>
      <path d={d} fill="none" stroke={color} strokeOpacity=".35" strokeWidth="4" vectorEffect="non-scaling-stroke" style={{ filter: 'blur(3px)' }} />
      <path d={d} fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}
