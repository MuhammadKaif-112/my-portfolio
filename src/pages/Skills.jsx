import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Skills() {
  const [skills, setSkills] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadSkills() {
      const { data, error } = await supabase
        .from('skills')
        .select('*')
        .order('id', { ascending: true })

      if (error) {
        setError(error.message)
      } else {
        setSkills(data)
      }
      setLoading(false)
    }
    loadSkills()
  }, [])

  if (loading) {
    return <p className="text-center py-20 text-gray-500">Loading...</p>
  }

  if (error) {
    return <p className="text-center py-20 text-red-600">Error: {error}</p>
  }

  return (
    <section className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-8">Skills</h1>
      <div className="flex flex-wrap gap-3">
        {skills.map((s) => (
          <span
            key={s.id}
            className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium"
          >
            {s.name}
          </span>
        ))}
      </div>
    </section>
  )
}