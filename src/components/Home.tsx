import React from 'react'

type Props = { onEnter: () => void }

export default function Home({ onEnter }: Props) {
  return (
    <div style={{display:'flex', flexDirection:'column', gap:24, alignItems:'center', padding:32}}>
      <h1>Welcome</h1>
      <div style={{maxWidth:720, textAlign:'center', color:'#374151'}}>
        <p style={{margin:0}}>Admin Dashboard</p>
      </div>

      <div style={{display:'flex', gap:8, justifyContent:'center', width:'100%'}}>
        <div className="card card-action" onClick={onEnter} tabIndex={0} role="button" aria-label="Open Users Management" style={{cursor:'pointer'}}>
          <div style={{display:'flex', flexDirection:'column', alignItems:'center', gap:12}}>
            <h2 style={{margin:'8px 0 0 0'}}>Users Management</h2>
            <p style={{margin:'0', color:'#64748b', fontSize:16}}>View, add, edit, and delete users</p>
          </div>
        </div>
      </div>
    </div>
  )
}
