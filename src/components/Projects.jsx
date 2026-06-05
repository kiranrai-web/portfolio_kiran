const projectList = [
  {
    title: 'Project One',
    description: 'A brief description of your React project with Tailwind styling and modern layout.',
  },
  {
    title: 'Project Two',
    description: 'A second featured project with responsive cards and polished UI states.',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="space-y-6">
      <h2 className="text-3xl font-semibold">Featured projects</h2>
      <div className="grid gap-6 lg:grid-cols-2">
        {projectList.map((project) => (
          <article key={project.title} className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8">
            <h3 className="text-xl font-semibold">{project.title}</h3>
            <p className="mt-3 text-slate-400">{project.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
