const PROJECTS = [
  {
    title: 'Interactive 3D Cyber-Portfolio',
    tag: 'Three.js • Tailwind v4 • Vite',
    description:
      'Real-time 3D robot character that tracks cursor coordinates in 3D space with dynamic flashlight page reveal and glassmorphic Bento architecture.',
    accent: 'border-cyan-500/40 hover:border-cyan-400',
    glow: 'from-cyan-500/20 via-transparent to-transparent',
    live: '#',
    github: 'https://github.com/mycodechronicles-commits/MyPortfolio',
  },
  {
    title: 'Next-Gen SaaS Analytics Dashboard',
    tag: 'React • Tailwind CSS • REST APIs',
    description:
      'High-performance dark-mode dashboard with real-time data visualizations, interactive command palette, and sub-second page transitions.',
    accent: 'border-violet-500/40 hover:border-violet-400',
    glow: 'from-violet-500/20 via-transparent to-transparent',
    live: '#',
    github: 'https://github.com/mycodechronicles-commits',
  },
  {
    title: 'AI-Powered Code Companion UI',
    tag: 'JavaScript • Modern UI • WebSockets',
    description:
      'Sleek developer workspace featuring live syntax streaming, split-screen preview, and animated micro-interactions.',
    accent: 'border-amber-500/40 hover:border-amber-400',
    glow: 'from-amber-500/20 via-transparent to-transparent',
    live: '#',
    github: 'https://github.com/mycodechronicles-commits',
  },
]

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 pt-24"
    >
      <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
            02 // FEATURED WORK
          </p>
          <h2 className="mt-1 text-3xl sm:text-4xl font-bold">
            Projects Engineered to Stand Out
          </h2>
        </div>
        <a
          href="https://github.com/mycodechronicles-commits"
          target="_blank"
          rel="noreferrer"
          className="text-sm text-cyan-400 hover:underline"
        >
          View all repositories on GitHub →
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PROJECTS.map((proj) => (
          <article
            key={proj.title}
            className={`group relative flex flex-col justify-between rounded-3xl border ${proj.accent} bg-slate-900/50 p-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl`}
          >
            <div
              className={`pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br ${proj.glow} opacity-60`}
            />
            <div className="relative z-10">
              <span className="inline-block rounded-lg bg-slate-800/90 px-3 py-1 text-xs font-mono text-cyan-300 mb-4">
                {proj.tag}
              </span>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition">
                {proj.title}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">{proj.description}</p>
            </div>

            <div className="relative z-10 mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold">
              <a
                href={proj.github}
                target="_blank"
                rel="noreferrer"
                className="text-slate-300 hover:text-white transition"
              >
                Source Code ↗
              </a>
              <a href={proj.live} className="text-cyan-400 hover:text-cyan-300 transition">
                Live Preview →
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ProjectsSection
