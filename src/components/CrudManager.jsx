import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export default function CrudManager({
  table,
  title,
  fields,
  titleField,
  subtitleField,
  orderBy = 'id',
  ascending = true,
}) {
  const makeEmpty = () => Object.fromEntries(fields.map((f) => [f.name, f.default ?? '']))

  const [rows, setRows] = useState([])
  const [form, setForm] = useState(makeEmpty())
  const [editingId, setEditingId] = useState(null)
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)

  async function load() {
    const { data, error } = await supabase
      .from(table)
      .select('*')
      .order(orderBy, { ascending })
    if (error) setMessage(error.message)
    else setRows(data)
  }

  useEffect(() => {
    load()
  }, [])

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setMessage('')

    const payload = {}
    fields.forEach((f) => {
      payload[f.name] = f.type === 'number' ? Number(form[f.name] || 0) : form[f.name]
    })

    const result = editingId
      ? await supabase.from(table).update(payload).eq('id', editingId)
      : await supabase.from(table).insert([payload])

    setSaving(false)
    if (result.error) {
      setMessage(result.error.message)
    } else {
      setForm(makeEmpty())
      setEditingId(null)
      setMessage(editingId ? 'Updated.' : 'Added.')
      load()
    }
  }

  function handleEdit(row) {
    setEditingId(row.id)
    setForm(Object.fromEntries(fields.map((f) => [f.name, row[f.name] ?? ''])))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this item?')) return
    const { error } = await supabase.from(table).delete().eq('id', id)
    if (error) setMessage(error.message)
    else load()
  }

  function cancelEdit() {
    setEditingId(null)
    setForm(makeEmpty())
  }

  const inputClass = 'w-full border border-slate-300 rounded-lg px-4 py-2 bg-white'

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold mb-6">{title}</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 mb-8"
      >
        <h2 className="font-semibold">{editingId ? 'Edit item' : 'Add new item'}</h2>

        {fields.map((f) => (
          <label key={f.name} className="block">
            <span className="text-sm text-slate-600">{f.label}</span>
            {f.type === 'textarea' ? (
              <textarea
                name={f.name}
                value={form[f.name]}
                onChange={handleChange}
                rows="4"
                required={f.required}
                className={inputClass}
              />
            ) : f.type === 'select' ? (
              <select
                name={f.name}
                value={form[f.name]}
                onChange={handleChange}
                className={inputClass}
              >
                {f.options.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            ) : (
              <input
                name={f.name}
                type={f.type === 'number' ? 'number' : 'text'}
                value={form[f.name]}
                onChange={handleChange}
                required={f.required}
                className={inputClass}
              />
            )}
          </label>
        ))}

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={saving}
            className="bg-brand text-white px-5 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {saving ? 'Saving...' : editingId ? 'Update' : 'Add'}
          </button>
          {editingId && (
            <button type="button" onClick={cancelEdit} className="border px-5 py-2 rounded-lg">
              Cancel
            </button>
          )}
        </div>
        {message && <p className="text-sm text-slate-600">{message}</p>}
      </form>

      <div className="space-y-3">
        {rows.map((row) => (
          <div
            key={row.id}
            className="bg-white rounded-xl border border-slate-200 p-4 flex justify-between items-center gap-4"
          >
            <div className="min-w-0">
              <p className="font-semibold truncate">{row[titleField]}</p>
              {subtitleField && (
                <p className="text-xs text-slate-500 truncate">{row[subtitleField]}</p>
              )}
            </div>
            <div className="flex gap-4 text-sm shrink-0">
              <button onClick={() => handleEdit(row)} className="text-brand hover:underline">
                Edit
              </button>
              <button onClick={() => handleDelete(row.id)} className="text-red-600 hover:underline">
                Delete
              </button>
            </div>
          </div>
        ))}
        {rows.length === 0 && <p className="text-slate-500 text-sm">Nothing here yet.</p>}
      </div>
    </div>
  )
}