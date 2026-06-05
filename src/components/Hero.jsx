export default function Hero() {
  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/80 p-10 shadow-xl shadow-slate-950/20">
      <div className="max-w-3xl space-y-6">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">Hello, I’m</p>
        <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl">Your Name</h1>
        <p className="text-lg leading-8 text-slate-300">
          A modern React portfolio built with Tailwind CSS. Showcase projects, skills, and contact info in a clean responsive design.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="#projects" className="rounded-full bg-cyan-500 px-5 py-3 text-sm font-medium text-slate-950 transition hover:bg-cyan-400">View projects</a>
          <a href="#contact" className="rounded-full border border-slate-700 px-5 py-3 text-sm text-slate-200 transition hover:border-cyan-500 hover:text-cyan-300">Contact me</a>
        </div>
      </div>
    </section>
  )
}
