import { useState, useEffect, useCallback } from 'react'
import { SAMPLE_DATA } from './data.js'

const STORAGE_KEY = 'allvtubers_v1'
const API_KEY_KEY = 'allvtubers_apikey'

// ─── useVtubers ───────────────────────────────────────────────────────────────
export function useVtubers() {
  const [list, setList] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      setList(raw ? JSON.parse(raw) : SAMPLE_DATA)
      if (!raw) localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_DATA))
    } catch {
      setList(SAMPLE_DATA)
    }
    setLoading(false)
  }, [])

  const persist = useCallback((newList) => {
    setList(newList)
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(newList)) } catch {}
  }, [])

  const add = useCallback((vtuber) => {
    setList((prev) => {
      const next = [vtuber, ...prev]
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)) } catch {}
      return next
    })
  }, [])

  const remove = useCallback((id) => {
    setList((prev) => {
      const next = prev.filter((v) => v.id !== id)
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)) } catch {}
      return next
    })
  }, [])

  const update = useCallback((id, patch) => {
    setList((prev) => {
      const next = prev.map((v) => (v.id === id ? { ...v, ...patch } : v))
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)) } catch {}
      return next
    })
  }, [])

  const reset = useCallback(() => {
    persist(SAMPLE_DATA)
  }, [persist])

  return { list: list ?? [], loading, add, remove, update, reset }
}

// ─── useApiKey ────────────────────────────────────────────────────────────────
export function useApiKey() {
  const [key, setKey] = useState('')

  useEffect(() => {
    try {
      const saved = localStorage.getItem(API_KEY_KEY)
      if (saved) setKey(saved)
    } catch {}
  }, [])

  const save = useCallback((k) => {
    setKey(k)
    try { localStorage.setItem(API_KEY_KEY, k) } catch {}
  }, [])

  const clear = useCallback(() => {
    setKey('')
    try { localStorage.removeItem(API_KEY_KEY) } catch {}
  }, [])

  return [key, save, clear]
}
