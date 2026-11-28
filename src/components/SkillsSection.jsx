const SKILLS = [
  { name: 'React / Preact', category: 'Frontend', level: 'Advanced', color: 'from-cyan-400 to-blue-500' },
  { name: 'Three.js / WebGL', category: '3D & Motion', level: '3D UI', color: 'from-violet-400 to-purple-600' },
  { name: 'Tailwind CSS v4', category: 'Styling', level: 'Expert', color: 'from-teal-400 to-cyan-500' },
  { name: 'JavaScript (ES6+)', category: 'Core', level: 'Advanced', color: 'from-amber-400 to-orange-500' },
  { name: 'Git & GitHub CI/CD', category: 'DevOps', level: 'Workflow', color: 'from-emerald-400 to-green-600' },
  { name: 'Responsive & 3D UX', category: 'Architecture', level: 'Modern', color: 'from-pink-400 to-rose-500' },
]

export function SkillsSection() {
  return (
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
  )
}

export default SkillsSection
