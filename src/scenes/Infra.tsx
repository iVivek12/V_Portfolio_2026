import { useLayoutEffect, useRef, useState } from 'react'
import { Scene, SceneHead } from '../components/Scene'
import { infraLayers, type InfraNode } from '../data/content'
import { gsap } from '../lib/motion'

/**
 * Infrastructure lab. The isometric stack is the visual (clicking a plane selects
 * that layer); the flat control panel beside it carries the large, readable node buttons.
 */
export default function Infra() {
  const all = infraLayers.flatMap((l) => l.nodes)
  const [sel, setSel] = useState<InfraNode>(all.find((n) => n.id === 'jenkins')!)
  const stack = useRef<HTMLDivElement>(null)
  const activeLayer = infraLayers.find((l) => l.nodes.some((n) => n.id === sel.id))!

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const layers = gsap.utils.toArray<HTMLElement>('.iso-layer', stack.current)
      layers.forEach((l, i) => {
        gsap.fromTo(l, { z: i * 30 }, {
          z: i * 95, ease: 'none',
          scrollTrigger: { trigger: stack.current, start: 'top 85%', end: 'center 45%', scrub: 0.8 },
        })
      })
      gsap.fromTo('.iso-world', { rotateZ: -12 }, { rotateZ: -22, ease: 'none', scrollTrigger: { trigger: stack.current, start: 'top bottom', end: 'bottom top', scrub: 1 } })
    })
    return () => mm.revert()
  }, [])

  return (
    <Scene id="infra" className="py-28 sm:py-40">
      <div data-depth className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SceneHead
          index="03"
          eyebrow="DevOps infrastructure lab"
          title={<>The layers beneath <span className="text-gradient">every release.</span></>}
          intro="Pick a layer or a tool to see where it shows up in my work. Everything here comes from what I actually use day to day."
        />

        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
          {/* Isometric stack: desktop only, decorative + layer selection */}
          <div ref={stack} className="relative hidden h-[560px] lg:block" style={{ perspective: '1600px' }} aria-hidden>
            <div className="iso-world relative h-full w-full [transform:rotateX(55deg)_rotateZ(-14deg)] [transform-style:preserve-3d]">
              {infraLayers.map((layer, i) => {
                const on = layer.id === activeLayer.id
                return (
                  <div key={layer.id} className="iso-layer absolute inset-x-[10%] top-[40%] h-[46%] [transform-style:preserve-3d]">
                    <div
                      onClick={() => setSel(layer.nodes[0])}
                      data-hover
                      className="absolute inset-0 cursor-pointer rounded-2xl border p-5 transition-all duration-500"
                      style={{
                        transform: `translateZ(${on ? 36 : 0}px)`,
                        borderColor: on ? layer.color : `${layer.color}40`,
                        background: `linear-gradient(135deg, ${layer.color}${on ? '2a' : '10'}, rgba(12,15,21,.9))`,
                        boxShadow: on ? `0 0 70px -10px ${layer.color}` : `0 0 40px -22px ${layer.color}`,
                      }}
                    >
                      <div className="grid-floor pointer-events-none absolute inset-0 rounded-2xl opacity-60" />
                      <p className="relative font-mono text-[12px] tracking-[0.25em]" style={{ color: layer.color }}>
                        L{i + 1} · {layer.title.toUpperCase()}
                      </p>
                      <div className="relative mt-3 flex flex-wrap gap-2">
                        {layer.nodes.map((n) => (
                          <span
                            key={n.id}
                            className="rounded-lg border px-3 py-1.5 text-sm"
                            style={{ borderColor: n.id === sel.id ? n.color : 'rgba(255,255,255,.12)', color: n.id === sel.id ? '#fff' : '#cbd5e1', background: n.id === sel.id ? `${n.color}30` : 'transparent' }}
                          >
                            {n.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Control panel */}
          <div className="space-y-4">
            <div className="glass rounded-2xl p-2" role="group" aria-label="Infrastructure layers">
              {infraLayers.map((layer, i) => {
                const on = layer.id === activeLayer.id
                return (
                  <div
                    key={layer.id}
                    className="flex flex-wrap items-center gap-3 rounded-xl px-3 py-3 transition-colors"
                    style={on ? { background: `${layer.color}12` } : undefined}
                  >
                    <button
                      onClick={() => setSel(layer.nodes[0])}
                      className="flex w-[170px] shrink-0 items-center gap-2.5 text-left"
                      aria-label={`Select layer ${layer.title}`}
                    >
                      <span className="grid h-7 w-7 place-items-center rounded-md font-mono text-[11px]" style={{ background: `${layer.color}22`, color: layer.color }}>
                        L{i + 1}
                      </span>
                      <span className={`text-sm ${on ? 'text-white' : 'text-mute'}`}>{layer.title}</span>
                    </button>
                    <div className="flex flex-wrap gap-2">
                      {layer.nodes.map((n) => {
                        const active = n.id === sel.id
                        return (
                          <button
                            key={n.id}
                            data-hover
                            onClick={() => setSel(n)}
                            aria-pressed={active}
                            className="flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm transition hover:-translate-y-0.5"
                            style={active
                              ? { borderColor: n.color, background: `${n.color}26`, color: '#fff', boxShadow: `0 0 24px -8px ${n.color}` }
                              : { borderColor: 'rgba(255,255,255,.12)', color: '#cbd5e1' }}
                          >
                            <span className="h-1.5 w-1.5 rounded-full" style={{ background: n.color }} />
                            {n.name}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>

            <aside className="glass relative overflow-hidden rounded-2xl p-7" aria-live="polite">
              <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full blur-3xl transition-colors" style={{ background: `${sel.color}22` }} />
              <p className="font-mono text-[11px] tracking-[0.2em]" style={{ color: sel.color }}>
                NODE · {sel.layer.toUpperCase()}
              </p>
              <h3 className="h-display mt-3 text-4xl">{sel.name}</h3>
              <p className="mt-4 leading-relaxed text-slate-300">{sel.summary}</p>
              <ul className="mt-5 space-y-2.5">
                {sel.points.map((p) => (
                  <li key={p} className="flex gap-3 text-sm text-mute">
                    <span style={{ color: sel.color }}>▸</span>
                    {p}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </div>
    </Scene>
  )
}
