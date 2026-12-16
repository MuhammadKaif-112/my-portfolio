export default function ProjectCard({ project }) {
  const tags = (project.tech_stack || '')
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean)

  return (
    <article className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col hover:border-brand hover:shadow-lg transition">
      {project.image_url ? (
        <img src={project.image_url} alt={project.title} className="h-44 w-full object-cover" />
      ) : (
        <div className="h-44 bg-ink flex items-center justify-center">
          <span className="font-display text-6xl text-sky">
            {project.title?.charAt(0)}
          </span>
        </div>
      )}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-display text-xl font-semibold mb-2">{project.title}</h3>
        <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-1">{project.description}</p>
        {tags.length > 0 && (
          <ul className="flex flex-wrap gap-2 mb-5">
            {tags.map((t) => (
              <li key={t} className="bg-slate-100 text-slate-700 text-xs px-2.5 py-1 rounded-full">
                {t}
              </li>
            ))}
          </ul>
        )}
        <div className="flex gap-5 text-sm font-medium">
          {project.github_link && project.github_link !== '#' && (
            <a href={project.github_link} target="_blank" rel="noreferrer" className="text-brand hover:underline">
              GitHub
            </a>
          )}
          {project.live_link && project.live_link !== '#' && (
            <a href={project.live_link} target="_blank" rel="noreferrer" className="text-brand hover:underline">
              Live demo
            </a>
          )}
        </div>
      </div>
    </article>
  )
}