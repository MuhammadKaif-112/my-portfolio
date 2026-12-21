import { useEffect, useState } from 'react'
import { supabase } from './supabase'

export function useTable(table, orderBy = 'id', ascending = true) {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    supabase
      .from(table)
      .select('*')
      .order(orderBy, { ascending })
      .then(({ data, error }) => {
        if (cancelled) return
        if (error) setError(error.message)
        else setRows(data)
        setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [table, orderBy, ascending])

  return { rows, loading, error }
}

export function useSettings() {
  const [settings, setSettings] = useState({})

  useEffect(() => {
    supabase
      .from('settings')
      .select('*')
      .then(({ data }) => {
        if (data) setSettings(Object.fromEntries(data.map((r) => [r.key, r.value])))
      })
  }, [])

  return settings
}