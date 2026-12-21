import { Link } from 'react-router-dom'
import { useTable } from '../lib/hooks'

export default function Services() {
  const { rows, loading, error } = useTable('services', 'sort_order')

  return (
    <section className="max-w-6xl mx-auto px-5 py-16">
      <h1 className="font-display text-4xl font-semibold mb-2">Services</h1>
      <p className="text-slate-600 mb-10">What I can help you with.</p>

      {loading && <p className="text-slate-500">Loading...</p>}
      {error && <p className="text-red-600">Error: {error}</p>}

      <div className="grid gap-6 sm:grid-cols-2">
        {rows.map((s) => (
          <div key={s.id} className="bg-white rounded-2xl border border-slate-200 p-7 flex flex-col">
            <h2 className="font-display text-xl font-semibold mb-2">{s.title}</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-1">{s.description}</p>
            {s.tools && <p className="text-xs text-brand mb-5">{s.tools}</p>}
            <Link to="/contact" className="text-sm font-medium text-brand hover:underline">
              Discuss this service
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}