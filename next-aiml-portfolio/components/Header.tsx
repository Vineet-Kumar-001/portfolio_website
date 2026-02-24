export function Header() {
  return (
    <header className="sticky top-0 z-30 mx-auto mt-4 flex max-w-5xl items-center justify-between rounded-full border border-slate-600/70 bg-slate-900/80 px-4 py-2 shadow-xl backdrop-blur-xl">
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-slate-900 text-lg font-display font-semibold shadow-[0_0_18px_rgba(56,189,248,0.7)]">
          λ
        </div>
        <div className="leading-tight">
          <div className="font-display text-sm font-semibold tracking-tight">
            Vineet Kumar
          </div>
          <div className="text-[11px] text-slate-400">AIML Engineer</div>
        </div>
      </div>
      <nav className="hidden items-center gap-4 text-xs text-slate-300 md:flex">
        <a href="#about" className="hover:text-slate-50">
          About
        </a>
        <a href="#skills" className="hover:text-slate-50">
          Skills
        </a>
        <a href="#projects" className="hover:text-slate-50">
          Projects
        </a>
        <a href="#experience" className="hover:text-slate-50">
          Experience
        </a>
        <a href="#stack" className="hover:text-slate-50">
          Build
        </a>
        <a href="#contact" className="hover:text-slate-50">
          Contact
        </a>
      </nav>
    </header>
  );
}

