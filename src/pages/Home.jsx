import { useState } from 'react'
import { Link } from 'react-router-dom'
import ProjectCard from '../components/ProjectCard'
import { useTable, useSettings } from '../lib/hooks'

export default function Home() {
  const [photoOk, setPhotoOk] = useState(true)
  const settings = useSettings()
  const { rows: allProjects } = useTable('projects', 'created_at', false)
  const { rows: allServices } = useTable('services', 'sort_order')
  const projects = allProjects.slice(0, 3)
  const services = allServices.slice(0, 3)

  return (
    <>
      <section className="relative overflow-hidden bg-ink text-white">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'radial-gradient(#475a8a 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-brand/30 blur-3xl" />

        <div className="relative max-w-6xl mx-auto px-5 py-16 md:py-24 grid md:grid-cols-[1.3fr_1fr] gap-12 items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-sm text-slate-300 mb-6">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Open to freelance work
            </p>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05]">
              Muhammad Kaif
            </h1>
            <p className="mt-4 text-xl sm:text-2xl text-sky font-display">
              AI student and developer
            </p>
            <p className="mt-6 max-w-xl text-slate-300 leading-relaxed">
              I build machine learning models and web apps. Here you can see
              my projects, my skills, and how to work with me.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/projects"
                className="bg-brand text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-500"
              >
                View projects
              </Link>
              <Link
                to="/contact"
                className="border border-white/30 text-white px-6 py-3 rounded-lg font-medium hover:bg-white/10"
              >
                Hire me
              </Link>
              {settings.resume_url && (
                <a
                  href={settings.resume_url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-300 underline underline-offset-4 hover:text-white"
                >
                  Download CV
                </a>
              )}
            </div>
          </div>

          <div className="relative mx-auto w-64 sm:w-72 md:w-full max-w-sm">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-3xl border-2 border-sky/60" />
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-slate-800">
              {photoOk ? (
                <img
                  src="/profile.png"
                  alt="Muhammad Kaif"
                  className="h-full w-full object-cover"
                  onError={() => setPhotoOk(false)}
                />
              ) : (
                <div className="h-full w-full flex items-center justify-center font-display text-7xl text-sky">
                  MK
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {services.length > 0 && (
        <section className="max-w-6xl mx-auto px-5 pt-16">
          <div className="flex items-end justify-between mb-8">
            <h2 className="font-display text-3xl font-semibold">What I do</h2>
            <Link to="/services" className="text-brand font-medium hover:underline">
              All services
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {services.map((s) => (
              <div key={s.id} className="bg-white rounded-2xl border border-slate-200 p-6">
                <h3 className="font-display text-xl font-semibold mb-2">{s.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {projects.length > 0 && (
        <section className="max-w-6xl mx-auto px-5 py-16">
          <div className="flex items-end justify-between mb-8">
            <h2 className="font-display text-3xl font-semibold">Recent projects</h2>
            <Link to="/projects" className="text-brand font-medium hover:underline">
              See all projects
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </section>
      )}

      <section className="max-w-6xl mx-auto px-5 pb-16">
        <div className="bg-ink text-white rounded-3xl px-8 py-12 text-center">
          <h2 className="font-display text-3xl font-semibold mb-3">Have a project in mind?</h2>
          <p className="text-slate-300 mb-6">Tell me what you need and I will get back to you.</p>
          <Link
            to="/contact"
            className="inline-block bg-brand px-6 py-3 rounded-lg font-medium hover:bg-blue-500"
          >
            Get in touch
          </Link>
        </div>
      </section>
    </>
  )
}