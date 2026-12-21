import { useTable } from '../lib/hooks'

function Timeline({ title, items }) {
  if (items.length === 0) return null
  return (
    <div className="mb-14">
      <h2 className="font-display text-2xl font-semibold mb-6">{title}</h2>
      <ol className="border-l-2 border-slate-200 space-y-8 ml-2">
        {items.map((i) => (
          <li key={i.id} className="pl-6 relative">
            <span className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full bg-brand border-4 border-paper" />
            {i.period && <p className="text-sm text-slate-500">{i.period}</p>}
            <h3 className="font-semibold text-lg">{i.title}</h3>
            {i.organization && <p className="text-brand text-sm mb-1">{i.organization}</p>}
            {i.description && (
              <p className="text-slate-600 text-sm leading-relaxed max-w-prose">{i.description}</p>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}

export default function Experience() {
  const { rows, loading, error } = useTable('experience', 'sort_order')
  const of = (kind) => rows.filter((r) => r.kind === kind)

  return (
    <section className="max-w-3xl mx-auto px-5 py-16">
      <h1 className="font-display text-4xl font-semibold mb-2">Experience</h1>
      <p className="text-slate-600 mb-10">My education, work and certificates.</p>

      {loading && <p className="text-slate-500">Loading...</p>}
      {error && <p className="text-red-600">Error: {error}</p>}

      <Timeline title="Education" items={of('education')} />
      <Timeline title="Experience" items={of('experience')} />
      <Timeline title="Certificates" items={of('certificate')} />
    </section>
  )
}