import { Scene, SceneHead } from '../components/Scene'
import { certifications, education } from '../data/content'

export default function Credentials() {
  return (
    <Scene id="credentials" className="py-28 sm:py-32">
      <div data-depth className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SceneHead index="08" eyebrow="Education & certifications" title={<>Credential <span className="text-gradient">vault.</span></>} />

        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <div data-reveal className="glass relative overflow-hidden rounded-3xl p-8 sm:p-10">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-cyan/10 blur-3xl" />
            <p className="eyebrow">Degree · {education.date}</p>
            <h3 className="h-display mt-5 text-3xl leading-tight sm:text-4xl">{education.degree}</h3>
            <p className="mt-4 text-slate-300">{education.school}</p>
            <p className="text-sm text-mute">{education.affiliation} · Visakhapatnam</p>
            <div className="mt-10 flex items-end gap-4">
              <span className="h-display text-7xl text-white">{education.gpa}</span>
              <span className="mb-3 font-mono text-sm text-mute">/ 10.00 GPA</span>
            </div>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-gradient-to-r from-cyan to-violet" style={{ width: `${(parseFloat(education.gpa) / 10) * 100}%` }} />
            </div>
          </div>

          <ul className="grid gap-3">
            {certifications.map((c, i) => (
              <li data-reveal key={c.name} className="group flex items-center gap-5 rounded-2xl border border-line bg-graphite/80 p-5 transition hover:border-white/25">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border font-mono text-xs" style={{ borderColor: `${c.color}55`, color: c.color, background: `${c.color}10` }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-white">{c.name}</p>
                  <p className="text-sm text-mute">{c.issuer}</p>
                </div>
                <span className="font-mono text-[10px] tracking-widest text-ok opacity-60 transition group-hover:opacity-100">COMPLETED</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Scene>
  )
}
