import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { FiCheck, FiUserPlus, FiX } from 'react-icons/fi'
import { Avatar, Button, Chips, DataTable, Input, Modal, PageHeader, State } from '@/shared/ui'
import { applyServerErrors } from '@/utils/serverErrors'
import { useAddUser, useUsers } from '../queries/userQueries'
const schema = z.object({ name: z.string().min(3, 'Enter full name'), email: z.email('Enter a valid email'), role: z.string() })
const columns = [
  { key: 'name', title: 'Person', render: (u) => <div className="flex items-center gap-3"><Avatar name={u.name} /><div><b>{u.name}</b><p className="text-xs text-soft">{u.email}</p></div></div> },
  { key: 'role', title: 'Role' },
]
const perms = [['Create and schedule posts', true], ['View publishing results', true], ['Connect social accounts', false], ['Manage users and settings', false]].map(([name, manager], id) => ({ id, name, manager }))
const mark = (yes) => (yes ? <FiCheck aria-label="Yes" /> : <FiX aria-label="No" className="text-rose-500" />)
function UserForm({ onDone }) {
  const add = useAddUser()
  const { register, control, handleSubmit, setError, formState: { errors } } = useForm({ resolver: zodResolver(schema), defaultValues: { name: '', email: '', role: 'Content Manager' } })
  const save = (d) => add.mutate(d, { onSuccess: onDone, onError: (e) => applyServerErrors(e, setError) || toast.error('Could not add user') })
  return (
    <form noValidate onSubmit={handleSubmit(save)} className="space-y-4">
      <Input label="Full name" error={errors.name?.message} {...register('name')} />
      <Input label="Email" type="email" error={errors.email?.message} {...register('email')} />
      <Controller control={control} name="role" render={({ field }) => <Chips options={['Administrator', 'Content Manager']} value={field.value} onChange={field.onChange} />} />
      <Button type="submit" icon={FiUserPlus} className="w-full" disabled={add.isPending}>Add user</Button>
    </form>
  )
}
export default function UserList() {
  const query = useUsers()
  const [open, setOpen] = useState(false)
  return (
    <>
      <PageHeader title="Users & roles" subtitle="Who can do what"><Button icon={FiUserPlus} onClick={() => setOpen(true)}>Add user</Button></PageHeader>
      <State query={query} empty="No users yet."><DataTable columns={columns} data={query.data ?? []} /></State>
      <h2 className="mb-2 mt-6 font-semibold">Permissions</h2>
      <DataTable data={perms} columns={[{ key: 'name', title: 'Permission' }, { key: 'a', title: 'Administrator', render: () => mark(true) }, { key: 'm', title: 'Content Manager', render: (p) => mark(p.manager) }]} />
      <Modal open={open} title="Add user" onClose={() => setOpen(false)}><UserForm onDone={() => setOpen(false)} /></Modal>
    </>
  )
}
