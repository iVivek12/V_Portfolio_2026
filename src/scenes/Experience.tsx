import { useEffect, useState } from 'react'
import { Scene, SceneHead } from '../components/Scene'
import { avayaProducts, experience, releaseSteps } from '../data/content'
import { prefersReducedMotion } from '../lib/motion'

export default function Experience() {
  const [team, setTeam] = useState(0)
  const [step, setStep] = useState(0)
  const [auto, setAuto] = useState(true)
  const t = experience.teams[team]

  // The release stepper cycles on its own until the visitor takes control.
  useEffect(() => {
    if (!auto || team !== 1 || prefersReducedMotion()) return
    const id = setInterval(() => setStep((s) => (s + 1) % releaseSteps.length), 2200)
    return () => clearInterval(id)
  }, [auto, team])

  return (
    <Scene id="experience" className="py-28 sm:py-40">
      <div data-depth className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SceneHead
          index="05"
          eyebrow="Professional experience · enterprise operations"
          title={<>Building & releasing <span className="text-gradient">enterprise systems.</span></>}
        />

        {/* Role header */}
        <div data-reveal className="glass mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl px-6 py-5">
          <div>
            <h3 className="h-display text-2xl sm:text-3xl">{experience.company}</h3>
            <p className="mt-1 text-mute">{experience.title} · {experience.location}</p>
          </div>
          <span className="flex items-center gap-2 rounded-full border border-ok/30 bg-ok/10 px-4 py-1.5 font-mono text-xs text-ok">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-ok" /> {experience.period}
          </span>
        </div>

        {/* Product environments */}
        <div data-reveal className="mb-10 grid grid-cols-2 gap-3 md:grid-cols-4">
          {avayaProducts.map((p, i) => (
            <div key={p.code} className="group relative overflow-hidden rounded-xl border border-line bg-graphite/70 p-4 transition hover:border-cyan/40">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-widest text-mute">
                <span>ENV-{String(i + 1).padStart(2, '0')}</span>
                <span className="text-ok">● online</span>
              </div>
              <p className="h-display mt-3 text-3xl text-white">{p.code}</p>
              <p className="mt-1 text-xs text-mute">{p.name}</p>
              <div className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-cyan transition-transform duration-500 group-hover:scale-x-100" />
            </div>
          ))}
        </div>

        {/* Team tabs */}
        <div role="tablist" aria-label="Teams" className="mb-6 flex flex-wrap gap-2">
          {experience.teams.map((tm, i) => (
            <button
              key={tm.id}
              role="tab"
              aria-selected={team === i}
              onClick={() => { setTeam(i); setStep(0) }}
              className={`rounded-full border px-5 py-2.5 text-sm transition ${team === i ? 'text-ink' : 'border-white/15 text-slate-300 hover:border-white/40'}`}
              style={team === i ? { background: tm.accent, borderColor: tm.accent } : undefined}
            >
              <span className="mr-2 font-mono text-[11px] opacity-70">TEAM {i + 1}</span>
              {tm.name}
            </button>
          ))}
        </div>

        <div role="tabpanel" className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <div className="glass rounded-2xl p-7">
            <p className="font-mono text-[11px] tracking-[0.2em]" style={{ color: t.accent }}>RESPONSIBILITIES</p>
            <ul className="mt-5 space-y-5">
              {t.bullets.map((b) => (
                <li key={b} className="flex gap-3 leading-relaxed text-slate-300">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: t.accent }} />
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-2">
              {t.tags.map((g) => <span key={g} className="rounded-md border border-white/10 px-2.5 py-1 font-mono text-[11px] text-slate-300">{g}</span>)}
            </div>
          </div>

          {team === 0 ? <BuildConsole accent={t.accent} /> : (
            <div className="glass rounded-2xl p-7">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[11px] tracking-[0.2em]" style={{ color: t.accent }}>RELEASE LIFECYCLE</p>
                <button onClick={() => setAuto((a) => !a)} className="font-mono text-[10px] tracking-widest text-mute hover:text-white">
                  {auto ? '❚❚ PAUSE' : '▶ PLAY'}
                </button>
              </div>
              <ol className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-6">
                {releaseSteps.map((s, i) => (
                  <li key={s.name}>
                    <button
                      onClick={() => { setStep(i); setAuto(false) }}
                      className="w-full text-left"
                      aria-current={i === step ? 'step' : undefined}
                    >
                      <span className={`block h-1 rounded-full transition-colors duration-500 ${i <= step ? '' : 'bg-white/10'}`} style={i <= step ? { background: t.accent } : undefined} />
                      <span className={`mt-2 block font-mono text-[10px] ${i === step ? 'text-white' : 'text-mute'}`}>{String(i + 1).padStart(2, '0')}</span>
                      <span className={`block text-[13px] ${i === step ? 'text-white' : 'text-mute'}`}>{s.name}</span>
                    </button>
                  </li>
                ))}
              </ol>
              <div className="mt-8 rounded-xl border border-line bg-ink/70 p-5 font-mono text-[12px] leading-6">
                <div className="text-mute">$ release --stage {releaseSteps[step].name.toLowerCase().replace(/ \/ /g, '-')}</div>
                <div key={step} className="text-slate-200">{releaseSteps[step].detail}</div>
                <div className="mt-3 grid grid-cols-4 gap-2">
                  {avayaProducts.map((p) => (
                    <span key={p.code} className="rounded border border-ok/25 bg-ok/[0.06] px-2 py-1 text-center text-[10px] text-ok">{p.code} ✓</span>
                  ))}
                </div>
              </div>
              <p className="mt-4 text-[11px] text-mute/70">Illustrative flow of the release process. Not real client data.</p>
            </div>
          )}
        </div>
      </div>
    </Scene>
  )
}

function BuildConsole({ accent }: { accent: string }) {
  const rows = [
    ['jenkins', 'trigger pipeline · client environment', 'ok'],
    ['build', 'compile & integrate product build', 'ok'],
    ['docker', 'container environment check', 'ok'],
    ['k8s', 'workload rollout', 'warn'],
    ['shell', 'diagnose env incident → patch config', 'ok'],
    ['deploy', 'automated deployment complete', 'ok'],
  ]
  return (
    <div className="glass rounded-2xl p-7">
      <p className="font-mono text-[11px] tracking-[0.2em]" style={{ color: accent }}>BUILD & INCIDENT CONSOLE</p>
      <div className="mt-6 space-y-2 rounded-xl border border-line bg-ink/70 p-5 font-mono text-[12px]">
        {rows.map(([k, v, s], i) => (
          <div key={i} className="flex items-center gap-3">
            <span className="w-14 shrink-0 text-cyan/70">{k}</span>
            <span className="flex-1 truncate text-slate-300">{v}</span>
            <span className={s === 'ok' ? 'text-ok' : 'text-warn'}>{s === 'ok' ? '✓' : '⚠ → ✓'}</span>
          </div>
        ))}
      </div>
      <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-1">
        {['Trigger', 'Build', 'Integrate', 'Deploy', 'Stabilise'].map((f, i, a) => (
          <div key={f} className="flex shrink-0 items-center gap-2">
            <span className="rounded-md border px-3 py-1.5 text-xs text-slate-200" style={{ borderColor: `${accent}55` }}>{f}</span>
            {i < a.length - 1 && <span className="text-mute">→</span>}
          </div>
        ))}
      </div>
      <p className="mt-4 text-[11px] text-mute/70">Representative workflow. Not real client data.</p>
    </div>
  )
}
