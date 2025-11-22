import React from 'react'

type Props = {
  current: 'home' | 'users',
  onNav: (view: 'home' | 'users') => void
}

export default function Navbar({ current, onNav }: Props) {
  return (
    <nav className="navbar">
      <button
        className={"btn btn-ghost" + (current === 'home' ? ' active' : '')}
        onClick={() => onNav('home')}
        aria-current={current === 'home' ? 'page' : undefined}
      >Home</button>
      <button
        className={"btn btn-ghost" + (current === 'users' ? ' active' : '')}
        onClick={() => onNav('users')}
        aria-current={current === 'users' ? 'page' : undefined}
      >User Management</button>
    </nav>
  )
}