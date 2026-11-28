import { useState, useEffect } from 'preact/hooks'
import { CyberBot3D } from './components/CyberBot3D'

const SKILLS = [
  { name: 'React / Preact', category: 'Frontend', level: 'Advanced', color: 'from-cyan-400 to-blue-500' },
  { name: 'Three.js / WebGL', category: '3D & Motion', level: '3D UI', color: 'from-violet-400 to-purple-600' },
  { name: 'Tailwind CSS v4', category: 'Styling', level: 'Expert', color: 'from-teal-400 to-cyan-500' },
  { name: 'JavaScript (ES6+)', category: 'Core', level: 'Advanced', color: 'from-amber-400 to-orange-500' },
  { name: 'Git & GitHub CI/CD', category: 'DevOps', level: 'Workflow', color: 'from-emerald-400 to-green-600' },
  { name: 'Responsive & 3D UX', category: 'Architecture', level: 'Modern', color: 'from-pink-400 to-rose-500' },
]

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

export function App() {
  // Normalized mouse coordinates (-1 to 1) for 3D character head/eye tracking
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  // Pixel coordinates for Flashlight / Spotlight reveal effect
  const [cursorPx, setCursorPx] = useState({ x: 600, y: 350 })
  // Progressive reveal state: page gradually brightens as user moves mouse or toggles torch
  const [revealProgress, setRevealProgress] = useState(0.25)
  const [fullLightMode, setFullLightMode] = useState(false)

  useEffect(() => {
    // Gradually reveal initial hero after mount
    const timer = setTimeout(() => {
      setRevealProgress((prev) => Math.max(prev, 0.55))
    }, 500)

    const handleMouseMove = (e) => {
      const normX = (e.clientX / window.innerWidth) * 2 - 1
      const normY = -(e.clientY / window.innerHeight) * 2 + 1
      setMousePos({ x: normX, y: normY })
      setCursorPx({ x: e.clientX, y: e.clientY })

      // Moving the mouse gradually charges up the page visibility to 100%
      setRevealProgress((prev) => Math.min(1, prev + 0.012))
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  // Intersection Observer for scroll-triggered section reveal
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal-on-scroll')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0')
            entry.target.classList.remove('opacity-0', 'translate-y-10')
          }
        })
      },
      { threshold: 0.14 }
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="relative min-h-screen bg-[#030712] text-slate-100 selection:bg-cyan-500 selection:text-slate-950 overflow-x-hidden font-sans">
      {/* Dynamic Cursor Flashlight / Spotlight Overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-500"
        style={{
          background: fullLightMode
            ? `radial-gradient(650px circle at ${cursorPx.x}px ${cursorPx.y}px, rgba(0, 242, 254, 0.13), rgba(139, 92, 246, 0.05) 45%, transparent 80%)`
            : `radial-gradient(520px circle at ${cursorPx.x}px ${cursorPx.y}px, rgba(0, 242, 254, 0.16), rgba(139, 92, 246, 0.07) 40%, rgba(3, 7, 18, ${
                0.88 - revealProgress * 0.65
              }) 78%)`,
        }}
      />

      {/* Subtle Cyber Grid Background */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(56, 189, 248, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.08) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Floating Glass Navbar */}
      <header className="sticky top-4 z-40 mx-auto max-w-6xl px-4">
        <nav className="flex items-center justify-between rounded-2xl border border-slate-800/80 bg-slate-950/70 px-5 py-3 backdrop-blur-xl shadow-lg shadow-cyan-950/20">
          <a href="#" className="flex items-center gap-2.5 text-lg font-bold tracking-tight">
            <span className="inline-block h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_12px_#00f2fe] animate-pulse" />
            <span className="bg-gradient-to-r from-white via-cyan-200 to-violet-400 bg-clip-text text-transparent">
              MyCodeChronicles
            </span>
          </a>

          <div className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
            <a href="#about" className="hover:text-cyan-400 transition-colors">
              3D Experience
            </a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors">
              Tech Stack
            </a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">
              Projects
            </a>
            <a href="#journey" className="hover:text-cyan-400 transition-colors">
              Journey
            </a>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setFullLightMode(!fullLightMode)}
              className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-medium text-cyan-300 hover:bg-cyan-500/20 transition cursor-pointer"
              title="Toggle Spotlight Torch vs Full Ambient Reveal"
            >
              {fullLightMode ? '🔦 Spotlight Mode' : '💡 Full Reveal'}
            </button>
            <a
              href="https://github.com/mycodechronicles-commits/MyPortfolio"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-4 py-1.5 text-xs font-semibold text-white shadow-md shadow-cyan-500/20 hover:opacity-95 transition"
            >
              GitHub ↗
            </a>
          </div>
        </nav>
      </header>

      {/* ================= HERO SECTION WITH 3D CHARACTER ================= */}
      <main className="relative z-10 mx-auto max-w-6xl px-6 pt-10 pb-24">
        <section
          id="about"
          className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 min-h-[78vh]"
        >
          {/* Left Column: Intro + Status + CTAs */}
          <div
            className="lg:col-span-6 space-y-6 transition-all duration-700"
            style={{ opacity: Math.max(0.35, revealProgress) }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              Available for Frontend & Full-Stack Roles
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.1]">
              Crafting{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-violet-400 bg-clip-text text-transparent">
                3D Interactive
              </span>{' '}
              Web Experiences.
            </h1>

            <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-xl">
              Move your mouse cursor around — my <span className="text-cyan-300 font-medium">3D Cyber-Bot companion</span> tracks your every move in real-time using{' '}
              <code className="text-violet-300 bg-violet-950/50 px-1.5 py-0.5 rounded">Three.js</code> +{' '}
              <code className="text-cyan-300 bg-cyan-950/50 px-1.5 py-0.5 rounded">React</code> while illuminating the interface.
            </p>

            {/* Interactive Reveal Meter */}
            <div className="max-w-md rounded-xl border border-slate-800 bg-slate-900/60 p-3.5 backdrop-blur-md">
              <div className="flex justify-between text-xs text-slate-400 mb-1.5">
                <span>⚡ Neural Spotlight Energy (Move mouse to charge)</span>
                <span className="text-cyan-400 font-semibold">
                  {Math.round(revealProgress * 100)}%
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-400 via-violet-500 to-amber-400 transition-all duration-300"
                  style={{ width: `${Math.round(revealProgress * 100)}%` }}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="rounded-xl bg-cyan-400 px-6 py-3 text-sm font-bold text-slate-950 shadow-[0_0_25px_rgba(0,242,254,0.4)] hover:bg-cyan-300 transition"
              >
                Explore 3D Projects →
              </a>
              <a
                href="#skills"
                className="rounded-xl border border-slate-700 bg-slate-900/70 px-6 py-3 text-sm font-semibold text-slate-200 hover:border-cyan-400/60 hover:text-cyan-300 transition"
              >
                View Tech Arsenal
              </a>
            </div>
          </div>

          {/* Right Column: Three.js 3D Character Canvas */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            {/* Ambient Backlight Glow behind 3D Robot */}
            <div className="pointer-events-none absolute -inset-4 rounded-full bg-gradient-to-tr from-cyan-500/20 via-violet-600/15 to-amber-500/10 blur-3xl" />

            <div className="relative w-full rounded-3xl border border-slate-800/80 bg-slate-950/40 backdrop-blur-sm p-2 shadow-2xl">
              <div className="absolute top-4 left-4 z-20 flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/80 px-3 py-1 text-[11px] text-cyan-300">
                <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                Three.js Live WebGL • Cursor Tracking Active
              </div>

              <CyberBot3D mousePos={mousePos} />

              <div className="absolute bottom-3 right-4 z-20 text-[11px] text-slate-400 font-mono">
                X: {mousePos.x.toFixed(2)} | Y: {mousePos.y.toFixed(2)}
              </div>
            </div>
          </div>
        </section>

        {/* ================= SKILLS BENTO SECTION ================= */}
        <section
          id="skills"
          className="reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 pt-20"
        >
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
              01 // CORE ARSENAL
            </p>
            <h2 className="mt-1 text-3xl sm:text-4xl font-bold">
              Modern Stack Built for Speed & Depth
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SKILLS.map((skill) => (
              <div
                key={skill.name}
                className="group relative rounded-2xl border border-slate-800/90 bg-slate-900/40 p-6 backdrop-blur-md hover:-translate-y-1.5 hover:border-cyan-500/50 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-slate-400">{skill.category}</span>
                  <span
                    className={`rounded-full bg-gradient-to-r ${skill.color} px-2.5 py-0.5 text-[11px] font-bold text-slate-950`}
                  >
                    {skill.level}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {skill.name}
                </h3>
              </div>
            ))}
          </div>
        </section>

        {/* ================= FEATURED PROJECTS BENTO GRID ================= */}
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

        {/* ================= EXPERIENCE TIMELINE ================= */}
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
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800/80 py-8 text-center text-xs text-slate-500">
        Built with Preact, Three.js & Tailwind CSS v4 • Deployed on Vercel
      </footer>
    </div>
  )
}

export default App
