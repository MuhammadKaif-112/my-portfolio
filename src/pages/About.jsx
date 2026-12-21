import { Link } from 'react-router-dom'
import { useSettings } from '../lib/hooks'

export default function About() {
  const s = useSettings()
  const paragraphs = (s.about_text || '').split('\n\n').filter(Boolean)

  const facts = [
    { label: 'Education', value: 'BS Artificial Intelligence, SS CASE IT University' },
    { label: 'Focus', value: 'Machine learning, AI algorithms and web development' },
    { label: 'Based in', value: s.location },
  ].filter((f) => f.value)

  return (
    <section className="max-w-6xl mx-auto px-5 py-16 grid md:grid-cols-[1.4fr_1fr] gap-12">
      <div>
        <h1 className="font-display text-4xl font-semibold mb-6">About me</h1>
        {paragraphs.map((p, i) => (
          <p key={i} className="text-slate-600 leading-relaxed mb-4 max-w-prose">
            {p}
          </p>
        ))}
        <Link to="/experience" className="inline-block mt-2 text-brand font-medium hover:underline">
          See my education and experience
        </Link>
      </div>

      <dl className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 self-start">
        {facts.map((f) => (
          <div key={f.label}>
            <dt className="text-sm text-slate-500">{f.label}</dt>
            <dd className="font-medium">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}