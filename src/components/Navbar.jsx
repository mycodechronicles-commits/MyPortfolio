import { useState } from 'preact/hooks'
import logoImg from './logo.png'

// Spark directions when toggle is clicked
const SPARK_DIRECTIONS = [
  { tx: '-30px', ty: '-18px', color: '#00f5d4' },
  { tx: '0px', ty: '-28px', color: '#22d3ee' },
  { tx: '30px', ty: '-18px', color: '#34d399' },
  { tx: '36px', ty: '0px', color: '#00f5d4' },
  { tx: '30px', ty: '18px', color: '#22d3ee' },
  { tx: '0px', ty: '28px', color: '#34d399' },
  { tx: '-30px', ty: '18px', color: '#00f5d4' },
  { tx: '-36px', ty: '0px', color: '#22d3ee' },
]

export function Navbar() {
  const [isOn, setIsOn] = useState(false)
  const [sparkKey, setSparkKey] = useState(0)
  const [showSocials, setShowSocials] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleToggle = () => {
    setIsOn(!isOn)
    setSparkKey((prev) => prev + 1)
  }

  return (
    <header className="sticky top-4 z-40 mx-auto w-[92%] md:w-[90%]">
      {/* Main Glass Navbar with White Shadow */}
      <nav className="flex items-center justify-between rounded-2xl border border-white/25 bg-white/10 px-4 py-2.5 sm:px-7 md:px-10 text-white backdrop-blur-xl shadow-lg shadow-white/20">
        
        {/* 1. Left: Logo Image */}
        <a href="#" className="flex items-center pl-1 sm:pl-2">
          <img
            src={logoImg}
            alt="Logo"
            className="h-9 w-9 sm:h-10 sm:w-10 rounded-lg object-contain"
          />
        </a>

        {/* 2. Center: Desktop Menu Links (Hidden on phone, visible on md+ screens) */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8 text-base font-[450] text-cyan-300">
          <a href="#home" className="hover:text-emerald-300 transition-colors">Home</a>
          <a href="#about" className="hover:text-emerald-300 transition-colors">About</a>
          <a href="#skills" className="hover:text-emerald-300 transition-colors">Skills</a>
          <a href="#projects" className="hover:text-emerald-300 transition-colors">Projects</a>
          <a href="#contact" className="hover:text-emerald-300 transition-colors">Contact</a>
        </div>

        {/* 3. Tactile Carbon-Mesh Toggle Switch (Visible on both Phone & Desktop) */}
        <div className="relative flex items-center">
          <button
            type="button"
            onClick={handleToggle}
            aria-label="Toggle Switch"
            className={`relative flex h-7 w-14 sm:h-8 sm:w-16 cursor-pointer items-center rounded-full p-1 transition-all duration-500 ease-in-out border-2 border-[#141414] overflow-hidden ${
              isOn
                ? 'bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 shadow-[inset_0_3px_7px_rgba(0,0,0,0.55),inset_0_0_12px_rgba(0,245,212,0.9)]'
                : 'bg-[#1a1a1a] shadow-[inset_0_4px_8px_rgba(0,0,0,0.9)]'
            }`}
          >
            {/* Dark Carbon-Mesh Textured Rolling Knob */}
            <span
              className={`h-5 w-5 sm:h-6 sm:w-6 rounded-full border border-black/80 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                isOn
                  ? 'translate-x-7 sm:translate-x-8 rotate-[360deg] shadow-[-3px_0_8px_rgba(0,0,0,0.55),inset_0_1px_2px_rgba(255,255,255,0.2)]'
                  : 'translate-x-0 rotate-0 shadow-[3px_0_8px_rgba(0,0,0,0.75),inset_0_1px_1px_rgba(255,255,255,0.12)]'
              }`}
              style={{
                backgroundColor: '#181818',
                backgroundImage:
                  'radial-gradient(#2e2e2e 1.25px, transparent 1.25px), radial-gradient(#272727 1.25px, #141414 1.25px)',
                backgroundSize: '5px 5px',
                backgroundPosition: '0 0, 2.5px 2.5px',
              }}
            />
          </button>

          {/* Spark Burst Effect on Click */}
          {sparkKey > 0 && (
            <div key={sparkKey} className="pointer-events-none absolute inset-0">
              {SPARK_DIRECTIONS.map((spark, index) => (
                <span
                  key={index}
                  className="spark-particle"
                  style={{
                    '--tx': spark.tx,
                    '--ty': spark.ty,
                    backgroundColor: spark.color,
                    boxShadow: `0 0 10px ${spark.color}, 0 0 18px ${spark.color}`,
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {/* 4. Right (Desktop): Dynamic Contact Me Button -> Morphs into 4 Social Icons */}
        <div
          className="hidden md:relative md:flex h-9 w-44 items-center justify-end"
          onMouseLeave={() => setShowSocials(false)}
        >
          {/* Contact Me Button */}
          <button
            type="button"
            onClick={() => setShowSocials(true)}
            className={`absolute right-0 cursor-pointer rounded-full border border-cyan-400/40 bg-cyan-500/15 px-5 py-1.5 text-xs font-semibold text-cyan-300 hover:bg-cyan-500/25 hover:text-emerald-300 transition-all duration-400 ease-out ${
              showSocials
                ? 'pointer-events-none scale-75 opacity-0 blur-xs'
                : 'scale-100 opacity-100 blur-0'
            }`}
          >
            Contact Me
          </button>

          {/* 4 Social Icons: Instagram, WhatsApp, GitHub, LinkedIn */}
          <div
            className={`flex items-center gap-3.5 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
              showSocials
                ? 'translate-y-0 scale-100 opacity-100'
                : 'pointer-events-none translate-y-2 scale-75 opacity-0'
            }`}
          >
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              title="Instagram"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/30 bg-white/5 text-cyan-300 hover:scale-115 hover:border-emerald-300 hover:text-emerald-300 transition-all duration-300"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>

            <a
              href="https://wa.me/"
              target="_blank"
              rel="noreferrer"
              title="WhatsApp"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/30 bg-white/5 text-cyan-300 hover:scale-115 hover:border-emerald-300 hover:text-emerald-300 transition-all duration-300"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
            </a>

            <a
              href="https://github.com/mycodechronicles-commits"
              target="_blank"
              rel="noreferrer"
              title="GitHub"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/30 bg-white/5 text-cyan-300 hover:scale-115 hover:border-emerald-300 hover:text-emerald-300 transition-all duration-300"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
              </svg>
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              title="LinkedIn"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/30 bg-white/5 text-cyan-300 hover:scale-115 hover:border-emerald-300 hover:text-emerald-300 transition-all duration-300"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </div>

        {/* 5. Mobile Hamburger Button (Visible only on Phone screens < md) */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Open Menu"
          className="flex md:hidden h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/30 bg-white/5 text-cyan-300 hover:text-emerald-300 transition"
        >
          {mobileMenuOpen ? (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>

      </nav>

      {/* ================= PHONE / MOBILE GLASS DROPDOWN MENU ================= */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-400 ease-in-out ${
          mobileMenuOpen ? 'mt-3 max-h-96 opacity-100' : 'mt-0 max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col gap-4 rounded-2xl border border-white/25 bg-white/10 p-5 backdrop-blur-xl shadow-lg shadow-white/15">
          {/* Mobile Navigation Links */}
          <div className="flex flex-col gap-3 text-base font-[450] text-cyan-300">
            <a href="#home" onClick={() => setMobileMenuOpen(false)} className="hover:text-emerald-300 transition-colors">Home</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="hover:text-emerald-300 transition-colors">About</a>
            <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="hover:text-emerald-300 transition-colors">Skills</a>
            <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="hover:text-emerald-300 transition-colors">Projects</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-emerald-300 transition-colors">Contact</a>
          </div>

          <div className="h-px w-full bg-white/15" />

          {/* Mobile Contact Me -> Social Handles Morph */}
          <div className="flex items-center justify-between">
            {!showSocials ? (
              <button
                type="button"
                onClick={() => setShowSocials(true)}
                className="w-full cursor-pointer rounded-full border border-cyan-400/40 bg-cyan-500/15 py-2 text-center text-xs font-semibold text-cyan-300 hover:bg-cyan-500/25 hover:text-emerald-300 transition-all"
              >
                Contact Me
              </button>
            ) : (
              <div className="flex w-full items-center justify-around py-1">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/30 bg-white/5 text-cyan-300 hover:text-emerald-300"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
                <a
                  href="https://wa.me/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/30 bg-white/5 text-cyan-300 hover:text-emerald-300"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                </a>
                <a
                  href="https://github.com/mycodechronicles-commits"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/30 bg-white/5 text-cyan-300 hover:text-emerald-300"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                  </svg>
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/30 bg-white/5 text-cyan-300 hover:text-emerald-300"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
