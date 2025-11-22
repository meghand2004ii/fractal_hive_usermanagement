import React from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { User } from '../types'

const schema = z.object({
  id: z.number().optional(),
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email'),
  phone: z.string().optional(),
  companyName: z.string().optional()
})

type FormType = z.infer<typeof schema>

type Props = { initialData?: User; onClose: () => void; onSave: (u: FormType) => void }

export default function UserForm({ initialData, onClose, onSave }: Props) {
  const { register, handleSubmit, formState: { errors } } = useForm<FormType>({
    resolver: zodResolver(schema),
    defaultValues: initialData ? {
      id: initialData.id,
      name: initialData.name,
      email: initialData.email,
      phone: initialData.phone,
      companyName: initialData.company?.name
    } : undefined
  })

  function submit(data: FormType) {
    const payload: any = {
      ...data,
      company: data.companyName ? { name: data.companyName } : undefined
    }
    onSave(payload)
  }

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>{initialData ? 'Edit User' : 'Create User'}</h3>
        <form onSubmit={handleSubmit(submit)}>
          <div className="form-row">
            <label>Name</label>
            <input className="input" {...register('name')} />
            {errors.name && <div className="error">{errors.name.message}</div>}
          </div>

          <div className="form-row">
            <label>Email</label>
            <input className="input" {...register('email')} />
            {errors.email && <div className="error">{errors.email.message}</div>}
          </div>

          <div className="form-row">
            <label>Phone</label>
            <input className="input" {...register('phone')} />
          </div>

          <div className="form-row">
            <label>Company</label>
            <input className="input" {...register('companyName')} />
          </div>

          <div style={{display:'flex', gap:8, justifyContent:'flex-end'}}>
            <button type="button" className="btn" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">Save</button>
          </div>
        </form>
      </div>
    </div>
  )
}
