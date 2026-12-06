import { useState } from 'react'
import { Scene, SceneHead } from '../components/Scene'
import { skillGroups } from '../data/content'

/** Tech ecosystem: clusters of nodes. Focusing one cluster dims the rest. */
export default function Skills() {
  const [focus, setFocus] = useState<string | null>(null)
  return (
    <Scene id="skills" className="py-28 sm:py-40">
      <div data-depth className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SceneHead
          index="07"
          eyebrow="Technical ecosystem"
          title={<>One connected <span className="text-gradient">toolchain.</span></>}
          intro="Grouped by where each tool sits in the delivery chain. Hover or tap a cluster to focus it."
        />

        <div className="mb-8 flex flex-wrap gap-2" role="toolbar" aria-label="Filter skill clusters">
          <button onClick={() => setFocus(null)} aria-pressed={focus === null} className={`rounded-full border px-4 py-1.5 text-xs transition ${focus === null ? 'border-white bg-white text-ink' : 'border-white/15 text-mute hover:text-white'}`}>All</button>
          {skillGroups.map((g) => (
            <button key={g.id} onClick={() => setFocus(focus === g.id ? null : g.id)} aria-pressed={focus === g.id} className="rounded-full border px-4 py-1.5 text-xs transition" style={focus === g.id ? { background: g.color, borderColor: g.color, color: '#06080c' } : { borderColor: 'rgba(255,255,255,.15)', color: '#8b95a7' }}>
              {g.title}
            </button>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" onMouseLeave={() => setFocus(null)}>
          {skillGroups.map((g, gi) => {
            const dim = focus !== null && focus !== g.id
            return (
              <div
                key={g.id}
                data-reveal
                data-hover
                onMouseEnter={() => setFocus(g.id)}
                className={`relative overflow-hidden rounded-2xl border bg-graphite/80 p-6 transition-all duration-500 ${dim ? 'scale-[0.98] opacity-30' : 'opacity-100'}`}
                style={{ borderColor: focus === g.id ? `${g.color}88` : 'rgba(148,163,184,.14)', boxShadow: focus === g.id ? `0 0 50px -20px ${g.color}` : undefined }}
              >
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-mute">CLUSTER {String(gi + 1).padStart(2, '0')}</p>
                  <span className="pulse-dot h-2 w-2 rounded-full" style={{ background: g.color }} />
                </div>
                <h3 className="mt-3 text-lg font-medium text-white">{g.title}</h3>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {g.items.map((s) => (
                    <li key={s} className="rounded-md border px-2.5 py-1 text-[12px] text-slate-200" style={{ borderColor: `${g.color}33`, background: `${g.color}0d` }}>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </Scene>
  )
}
