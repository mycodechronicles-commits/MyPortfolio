const TIMELINE = [
  {
    year: 'Present',
    role: 'Frontend & Creative Web Developer',
    org: 'EVD Tech & Personal Projects',
    desc: 'Building responsive, interactive web applications with React, modern CSS architectures, and 3D WebGL experiences.',
  },
  {
    year: '2025 - 2026',
    role: 'Full-Stack Web Engineering Journey',
    org: 'MyCodeChronicles',
    desc: 'Engineered scalable frontend components, mastered Git/Vercel deployment pipelines, and crafted custom UI frameworks.',
  },
]

export function JourneySection() {
  return (
    <section
      id="journey"
      className="reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 pt-24"
    >
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
          03 // CAREER & TIMELINE
        </p>
        <h2 className="mt-1 text-3xl sm:text-4xl font-bold">My Development Journey</h2>
      </div>

      <div className="relative border-l-2 border-cyan-500/40 ml-4 pl-8 space-y-10">
        {TIMELINE.map((item) => (
          <div key={item.role} className="relative group">
            <span className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-2 border-cyan-400 bg-slate-950 shadow-[0_0_12px_#00f2fe]" />
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 backdrop-blur-md group-hover:border-cyan-500/40 transition">
              <span className="text-xs font-mono text-cyan-400">{item.year}</span>
              <h3 className="text-lg font-bold text-white mt-1">{item.role}</h3>
              <p className="text-xs text-violet-300 mb-2">{item.org}</p>
              <p className="text-sm text-slate-400">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default JourneySection
