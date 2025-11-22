import React, { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { User } from './types'
import UserTable from './components/UserTable'
import UserForm from './components/UserForm'
import SearchBar from './components/SearchBar'
import Home from './components/Home'
import Navbar from './components/Navbar'

const USERS_API = 'https://jsonplaceholder.typicode.com/users'

export default function App() {
  const { data, isLoading, isError } = useQuery(['users'], async () => {
    const res = await axios.get<User[]>(USERS_API)
    return res.data
  })

  const queryClient = useQueryClient()

  const [users, setUsers] = useState<User[]>([])
  const [search, setSearch] = useState('')
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [page, setPage] = useState(1)
  const pageSize = 6
  const [view, setView] = useState<'home' | 'users'>('home')

  // Load from localStorage if available, otherwise fall back to fetched data
  useEffect(() => {
    const raw = localStorage.getItem('users')
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as User[]
        setUsers(parsed)
        queryClient.setQueryData(['users'], parsed)
        return
      } catch (e) {
        console.warn('Failed to parse users from localStorage, falling back to API', e)
      }
    }

    if (data) {
      setUsers(data)
    }
  }, [data, queryClient])

  function persist(next: User[]) {
    try {
      localStorage.setItem('users', JSON.stringify(next))
    } catch (e) {
      console.warn('Failed to persist users to localStorage', e)
    }
    queryClient.setQueryData(['users'], next)
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return users
    return users.filter(u => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q))
  }, [users, search])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  useEffect(() => { if (page > totalPages) setPage(totalPages) }, [totalPages])

  const pageItems = filtered.slice((page - 1) * pageSize, page * pageSize)

  function handleCreate() {
    setEditingUser(null)
    setShowForm(true)
  }

  function handleNav(next: 'home' | 'users') {
    setView(next)
    try { window.history.pushState({}, '', next === 'users' ? '/users' : '/') } catch {}
  }

  // initialize view from URL and handle browser back/forward
  useEffect(() => {
    const init = () => {
      if (window.location.pathname === '/users') setView('users')
      else setView('home')
    }
    init()
    const onPop = () => {
      if (window.location.pathname === '/users') setView('users')
      else setView('home')
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  function handleSave(user: Omit<User, 'id'> & Partial<Pick<User, 'id'>>) {
    if (user.id) {
      setUsers(prev => {
        const next = prev.map(p => (p.id === user.id ? { ...p, ...user } as User : p))
        persist(next)
        return next
      })
    } else {
      setUsers(prev => {
        const nextId = prev.length ? Math.max(...prev.map(u => u.id)) + 1 : 1
        const next = [{ ...(user as User), id: nextId }, ...prev]
        persist(next)
        return next
      })
    }
    setShowForm(false)
  }

  function handleEdit(u: User) {
    setEditingUser(u)
    setShowForm(true)
  }

  function handleDelete(id: number) {
    const ok = window.confirm('Delete this user?')
    if (!ok) return
    setUsers(prev => {
      const next = prev.filter(p => p.id !== id)
      persist(next)
      return next
    })
  }

  return (
    <>
      <Navbar current={view} onNav={handleNav} />
      <div className="container">
        {view === 'home' && (
          <Home onEnter={() => handleNav('users')} />
        )}

        {view === 'users' && (
          <>
            <div className="header">
              <h2>Users</h2>
              <div style={{display:'flex', gap:10, alignItems:'center'}}>
                <SearchBar value={search} onChange={setSearch} />
                <button className="btn btn-primary" onClick={handleCreate}>+ New</button>
              </div>
            </div>

            {isLoading && <div>Loading users...</div>}
            {isError && <div>Error loading users.</div>}

            {!isLoading && !isError && (
              <>
                <UserTable users={pageItems} onEdit={handleEdit} onDelete={handleDelete} />

                <div className="pagination">
                  <button className="btn btn-ghost" onClick={() => setPage(p => Math.max(1, p-1))} disabled={page===1}>Prev</button>
                  <div>Page {page} / {totalPages}</div>
                  <button className="btn btn-ghost" onClick={() => setPage(p => Math.min(totalPages, p+1))} disabled={page===totalPages}>Next</button>
                </div>
              </>
            )}

            {showForm && (
              <UserForm
                initialData={editingUser ?? undefined}
                onClose={() => setShowForm(false)}
                onSave={(u) => handleSave(u)}
              />
            )}
          </>
        )}
      </div>
    </>
  )
}
