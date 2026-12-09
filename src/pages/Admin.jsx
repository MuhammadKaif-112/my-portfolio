import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

const emptyProject = {
  title: '',
  description: '',
  tech_stack: '',
  image_url: '',
  github_link: '',
  live_link: '',
}

function ProjectsManager() {
  const [projects, setProjects] = useState([])
  const [form, setForm] = useState(emptyProject)
  const [editingId, setEditingId] = useState(null)
  const [message, setMessage] = useState('')

  async function load() {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) setMessage(error.message)
    else setProjects(data)
  }

  useEffect(() => {
    load()
  }, [])

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setMessage('')

    const result = editingId
      ? await supabase.from('projects').update(form).eq('id', editingId)
      : await supabase.from('projects').insert([form])

    if (result.error) {
      setMessage(result.error.message)
    } else {
      setForm(emptyProject)
      setEditingId(null)
      setMessage(editingId ? 'Project update ho gaya.' : 'Project add ho gaya.')
      load()
    }
  }

  function handleEdit(p) {
    setEditingId(p.id)
    setForm({
      title: p.title || '',
      description: p.description || '',
      tech_stack: p.tech_stack || '',
      image_url: p.image_url || '',
      github_link: p.github_link || '',
      live_link: p.live_link || '',
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function handleDelete(id) {
    if (!window.confirm('Is project ko delete karna hai?')) return
    const { error } = await supabase.from('projects').delete().eq('id', id)
    if (error) setMessage(error.message)
    else load()
  }

  function cancelEdit() {
    setEditingId(null)
    setForm(emptyProject)
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6 space-y-3 mb-8">
        <h2 className="text-xl font-semibold">
          {editingId ? 'Project edit karo' : 'Naya project add karo'}
        </h2>
        <input name="title" value={form.title} onChange={handleChange} placeholder="Title" required className="w-full border rounded-lg px-4 py-2" />
        <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" rows="3" className="w-full border rounded-lg px-4 py-2" />
        <input name="tech_stack" value={form.tech_stack} onChange={handleChange} placeholder="Tech stack (e.g. Python, Flask)" className="w-full border rounded-lg px-4 py-2" />
        <input name="image_url" value={form.image_url} onChange={handleChange} placeholder="Image URL (optional)" className="w-full border rounded-lg px-4 py-2" />
        <input name="github_link" value={form.github_link} onChange={handleChange} placeholder="GitHub link" className="w-full border rounded-lg px-4 py-2" />
        <input name="live_link" value={form.live_link} onChange={handleChange} placeholder="Live demo link" className="w-full border rounded-lg px-4 py-2" />
        <div className="flex gap-3">
          <button type="submit" className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
            {editingId ? 'Update' : 'Add'}
          </button>
          {editingId && (
            <button type="button" onClick={cancelEdit} className="border px-5 py-2 rounded-lg">
              Cancel
            </button>
          )}
        </div>
        {message && <p className="text-sm text-gray-600">{message}</p>}
      </form>

      <div className="space-y-3">
        {projects.map((p) => (
          <div key={p.id} className="bg-white rounded-lg shadow p-4 flex justify-between items-center gap-4">
            <div>
              <p className="font-semibold">{p.title}</p>
              <p className="text-xs text-gray-500">{p.tech_stack}</p>
            </div>
            <div className="flex gap-3 text-sm shrink-0">
              <button onClick={() => handleEdit(p)} className="text-blue-600 hover:underline">Edit</button>
              <button onClick={() => handleDelete(p.id)} className="text-red-600 hover:underline">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function SkillsManager() {
  const [skills, setSkills] = useState([])
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  async function load() {
    const { data, error } = await supabase.from('skills').select('*').order('id')
    if (error) setMessage(error.message)
    else setSkills(data)
  }

  useEffect(() => {
    load()
  }, [])

  async function handleAdd(e) {
    e.preventDefault()
    if (!name.trim()) return
    const { error } = await supabase.from('skills').insert([{ name: name.trim() }])
    if (error) setMessage(error.message)
    else {
      setName('')
      setMessage('')
      load()
    }
  }

  async function handleDelete(id) {
    const { error } = await supabase.from('skills').delete().eq('id', id)
    if (error) setMessage(error.message)
    else load()
  }

  return (
    <div>
      <form onSubmit={handleAdd} className="bg-white rounded-xl shadow p-6 flex gap-3 mb-8">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nayi skill (e.g. Docker)"
          className="flex-1 border rounded-lg px-4 py-2"
        />
        <button type="submit" className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
          Add
        </button>
      </form>
      {message && <p className="text-sm text-red-600 mb-4">{message}</p>}

      <div className="flex flex-wrap gap-3">
        {skills.map((s) => (
          <span key={s.id} className="bg-blue-100 text-blue-700 pl-4 pr-2 py-2 rounded-full text-sm font-medium flex items-center gap-2">
            {s.name}
            <button onClick={() => handleDelete(s.id)} className="text-red-600 font-bold px-1" title="Delete">
              ×
            </button>
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Admin() {
  const [tab, setTab] = useState('projects')
  const navigate = useNavigate()

  async function handleLogout() {
    await supabase.auth.signOut()
    navigate('/login')
  }

  return (
    <section className="max-w-3xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <button onClick={handleLogout} className="text-sm text-red-600 hover:underline">
          Logout
        </button>
      </div>

      <div className="flex gap-3 mb-8">
        {['projects', 'skills'].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-5 py-2 rounded-lg capitalize ${
              tab === t ? 'bg-blue-600 text-white' : 'bg-white border'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'projects' ? <ProjectsManager /> : <SkillsManager />}
    </section>
  )
}