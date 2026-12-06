import { lazy, Suspense, useEffect, useState } from 'react'
import { ScrollTrigger, initSmoothScroll, hasWebGL, prefersReducedMotion, stopScroll, scrollToId } from './lib/motion'
import Boot from './components/Boot'
import Nav from './components/Nav'
import Cursor from './components/Cursor'
import Hero from './scenes/Hero'
import About from './scenes/About'
import Pipeline from './scenes/Pipeline'
import Infra from './scenes/Infra'
import Cloud from './scenes/Cloud'
import Experience from './scenes/Experience'
import Projects from './scenes/Projects'
import Skills from './scenes/Skills'
import Credentials from './scenes/Credentials'
import Contact from './scenes/Contact'

const InfraField = lazy(() => import('./components/InfraField'))

export default function App() {
  const [booted, setBooted] = useState(
    () => prefersReducedMotion() || sessionStorage.getItem('vp-booted') === '1' || !!location.hash,
  )
  const [webgl] = useState(() => hasWebGL() && !prefersReducedMotion())

  useEffect(() => {
    const lenis = initSmoothScroll()
    return () => lenis?.destroy()
  }, [])

  useEffect(() => {
    stopScroll(!booted)
    if (booted) {
      sessionStorage.setItem('vp-booted', '1')
      requestAnimationFrame(() => {
        ScrollTrigger.refresh()
        const id = location.hash.slice(1)
        if (id) setTimeout(() => scrollToId(id), 60)
      })
    }
  }, [booted])

  useEffect(() => {
    // Recalculate pinned scenes once fonts and images settle.
    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh)
    window.addEventListener('load', refresh)
    return () => window.removeEventListener('load', refresh)
  }, [])

  return (
    <>
      <div className="fixed inset-0 -z-10" aria-hidden>
        {webgl ? (
          <Suspense fallback={null}>
            <InfraField />
          </Suspense>
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#0b1a2e_0%,#06080c_60%)]" />
        )}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#06080c_100%)]" />
      </div>
      {!booted && <Boot onDone={() => setBooted(true)} />}
      <Nav />
      <Cursor />
      <main>
        <Hero ready={booted} />
        <About />
        <Pipeline />
        <Infra />
        <Cloud />
        <Experience />
        <Projects />
        <Skills />
        <Credentials />
        <Contact />
      </main>
    </>
  )
}
