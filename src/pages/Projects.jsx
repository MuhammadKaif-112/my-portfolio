import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import ProjectCard from '../components/ProjectCard'

export default function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadProjects() {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) setError(error.message)
      else setProjects(data)
      setLoading(false)
    }
    loadProjects()
  }, [])

  return (
    <section className="max-w-6xl mx-auto px-5 py-16">
      <h1 className="font-display text-4xl font-semibold mb-2">Projects</h1>
      <p className="text-slate-600 mb-10">A selection of the things I've built.</p>

      {loading && <p className="text-slate-500">Loading...</p>}
      {error && <p className="text-red-600">Error: {error}</p>}
      {!loading && !error && projects.length === 0 && (
        <p className="text-slate-500">No projects yet.</p>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </section>
  )
}