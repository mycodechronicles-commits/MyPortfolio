import { CyberBot3D } from './CyberBot3D'

export function HeroSection({ mousePos, revealProgress }) {
  return (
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
          Move your mouse cursor around — my{' '}
          <span className="text-cyan-300 font-medium">3D Cyber-Bot companion</span> tracks your
          every move in real-time using{' '}
          <code className="text-violet-300 bg-violet-950/50 px-1.5 py-0.5 rounded">Three.js</code> +{' '}
          <code className="text-cyan-300 bg-cyan-950/50 px-1.5 py-0.5 rounded">React</code> while
          illuminating the interface.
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
  )
}

export default HeroSection
