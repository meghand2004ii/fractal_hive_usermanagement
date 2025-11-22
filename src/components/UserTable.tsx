import React from 'react'
import { User } from '../types'

type Props = { users: User[]; onEdit: (u: User) => void; onDelete: (id: number) => void }
export default function UserTable({ users, onEdit, onDelete }: Props) {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Company</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.map(u => (
          <tr key={u.id}>
            <td>{u.name}</td>
            <td>{u.email}</td>
            <td>{u.phone ?? '-'}</td>
            <td>{u.company?.name ?? '-'}</td>
            <td>
              <div className="actions">
                <button className="btn" onClick={() => onEdit(u)}>Edit</button>
                <button className="btn" onClick={() => onDelete(u.id)}>Delete</button>
              </div>
            </td>
          </tr>
        ))}
        {users.length === 0 && (
          <tr><td colSpan={5} style={{textAlign:'center',padding:16}}>No users found</td></tr>
        )}
      </tbody>
    </table>
  )
}
