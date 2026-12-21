import { useTable } from '../lib/hooks'

export default function Skills() {
  const { rows, loading, error } = useTable('skills', 'id')

  const groups = rows.reduce((acc, s) => {
    const c = s.category || 'Other'
    ;(acc[c] = acc[c] || []).push(s)
    return acc
  }, {})

  return (
    <section className="max-w-4xl mx-auto px-5 py-16">
      <h1 className="font-display text-4xl font-semibold mb-2">Skills</h1>
      <p className="text-slate-600 mb-10">Tools and technologies I work with.</p>

      {loading && <p className="text-slate-500">Loading...</p>}
      {error && <p className="text-red-600">Error: {error}</p>}

      <div className="space-y-10">
        {Object.entries(groups).map(([category, items]) => (
          <div key={category}>
            <h2 className="font-display text-xl font-semibold mb-4">{category}</h2>
            <ul className="flex flex-wrap gap-3">
              {items.map((s) => (
                <li
                  key={s.id}
                  className="bg-white border border-slate-200 px-5 py-2.5 rounded-full text-sm font-medium hover:border-brand hover:text-brand transition"
                >
                  {s.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}