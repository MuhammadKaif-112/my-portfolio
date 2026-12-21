import { useSettings } from '../lib/hooks'

export default function Footer() {
  const s = useSettings()
  const socials = [
    { label: 'GitHub', href: s.github },
    { label: 'LinkedIn', href: s.linkedin },
    { label: 'Fiverr', href: s.fiverr },
  ].filter((x) => x.href)

  return (
    <footer className="bg-ink text-slate-400">
      <div className="max-w-6xl mx-auto px-5 py-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
        <p>© {new Date().getFullYear()} Muhammad Kaif. All rights reserved.</p>
        <ul className="flex gap-6">
          {socials.map((x) => (
            <li key={x.label}>
              <a href={x.href} target="_blank" rel="noreferrer" className="hover:text-white">
                {x.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}