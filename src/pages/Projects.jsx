import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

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

      if (error) {
        setError(error.message)
      } else {
        setProjects(data)
      }
      setLoading(false)
    }
    loadProjects()
  }, [])

  if (loading) {
    return <p className="text-center py-20 text-gray-500">Loading...</p>
  }

  if (error) {
    return <p className="text-center py-20 text-red-600">Error: {error}</p>
  }

  return (
    <section className="max-w-5xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-8">Projects</h1>

      {projects.length === 0 ? (
        <p className="text-gray-500">Abhi koi project nahi hai.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <div key={p.id} className="bg-white rounded-xl shadow overflow-hidden flex flex-col">
              {p.image_url && (
                <img src={p.image_url} alt={p.title} className="h-40 w-full object-cover" />
              )}
              <div className="p-6 flex flex-col flex-1">
                <h2 className="text-xl font-semibold mb-2">{p.title}</h2>
                <p className="text-gray-600 text-sm mb-3 flex-1">{p.description}</p>
                <p className="text-xs text-blue-600 mb-4">{p.tech_stack}</p>
                <div className="flex gap-4 text-sm">
                  {p.github_link && (
                    <a href={p.github_link} target="_blank" rel="noreferrer" className="text-gray-700 hover:text-blue-600">GitHub</a>
                  )}
                  {p.live_link && (
                    <a href={p.live_link} target="_blank" rel="noreferrer" className="text-gray-700 hover:text-blue-600">Live Demo</a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}