import { useEffect, useRef } from 'react'
import { gsap, isDesktop, prefersReducedMotion } from '../lib/motion'

/** A soft follower ring. The native cursor stays visible for accessibility. */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isDesktop() || prefersReducedMotion() || !ring.current) return
    const el = ring.current
    el.style.display = 'block'
    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3' })
    const move = (e: PointerEvent) => {
      xTo(e.clientX); yTo(e.clientY)
      const interactive = (e.target as HTMLElement).closest('a,button,[data-hover]')
      gsap.to(el, { scale: interactive ? 1.9 : 1, borderColor: interactive ? 'rgba(34,211,238,0.8)' : 'rgba(255,255,255,0.35)', duration: 0.25 })
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])

  return (
    <div
      ref={ring}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[90] -ml-4 -mt-4 hidden h-8 w-8 rounded-full border border-white/35 mix-blend-difference"
    />
  )
}
