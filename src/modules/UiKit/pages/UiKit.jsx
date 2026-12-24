import { useState } from 'react'
import toast from 'react-hot-toast'
import { FiPlus, FiSend, FiDownload, FiTrash2 } from 'react-icons/fi'
import { ActionButton, Avatar, Button, Chips, ConfirmModal, DataTable, Input, Modal, PageHeader, SearchInput, State, StatusBadge } from '@/shared/ui'
const Section = ({ title, children }) => <section className="card mb-4"><h2 className="mb-3 font-semibold">{title}</h2><div className="flex flex-wrap items-center gap-3">{children}</div></section>
const rows = [{ id: 1, name: 'Asha Verma', status: 'published' }, { id: 2, name: 'Ravi Kumar', status: 'scheduled' }, { id: 3, name: 'Neha Singh', status: 'failed' }]
export default function UiKit() {
  const [modal, setModal] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const [tab, setTab] = useState('month')
  const [text, setText] = useState('')
  const say = (m) => () => toast.success(m)
  return (
    <>
      <PageHeader title="UI Kit" subtitle="All shared components on one page" />
      <Section title="Buttons"><Button icon={FiPlus} onClick={say('Primary')}>Primary</Button><Button variant="info" icon={FiSend} onClick={say('Solid')}>Solid</Button><Button variant="outline" icon={FiDownload} onClick={say('Outline')}>Outline</Button><Button variant="ghost" onClick={say('Ghost')}>Ghost</Button><Button variant="danger" icon={FiTrash2} onClick={() => toast.error('Danger')}>Danger</Button><Button disabled>Disabled</Button></Section>
      <Section title="Action buttons">{['view', 'edit', 'add', 'update', 'delete', 'approve', 'reject', 'deactivate'].map((a) => <ActionButton key={a} action={a} withLabel onClick={say(a)} />)}{['view', 'edit', 'update', 'delete'].map((a) => <ActionButton key={`i${a}`} action={a} onClick={say(a)} />)}</Section>
      <Section title="Inputs and tabs"><div className="w-64"><Input label="Email" placeholder="name@example.com" /></div><div className="w-64"><Input label="With error" error="This field is required" /></div><SearchInput value={text} onChange={setText} /><Chips options={['month', 'week', 'day']} value={tab} onChange={setTab} /></Section>
      <Section title="Badges and avatars">{['draft', 'scheduled', 'queued', 'processing', 'published', 'failed', 'cancelled'].map((s) => <StatusBadge key={s} status={s} />)}<Avatar name="Asha Verma" /><Avatar name="Ravi Kumar" /></Section>
      <Section title="Popups and toasts"><Button onClick={() => setModal(true)}>Open modal</Button><Button variant="outline" onClick={() => setConfirm(true)}>Confirm delete</Button><Button variant="ghost" onClick={say('Saved')}>Success toast</Button><Button variant="ghost" onClick={() => toast.error('Could not save')}>Error toast</Button></Section>
      <h2 className="mb-2 font-semibold">Table and list</h2>
      <DataTable data={rows.filter((r) => r.name.toLowerCase().includes(text.toLowerCase()))} columns={[{ key: 'name', title: 'Name' }, { key: 'status', title: 'Status', render: (r) => <StatusBadge status={r.status} /> }, { key: 'a', title: 'Actions', render: () => <div className="flex gap-2"><ActionButton action="view" onClick={say('View')} /><ActionButton action="edit" onClick={say('Edit')} /><ActionButton action="delete" onClick={() => setConfirm(true)} /></div> }]} />
      <div className="mt-4 grid gap-4 md:grid-cols-2"><State query={{ isLoading: true }} /><State query={{ data: [] }} empty="Empty state: nothing here yet." /></div>
      <Modal open={modal} title="Modal" onClose={() => setModal(false)}><p className="text-soft">Any content goes here.</p></Modal>
      <ConfirmModal open={confirm} title="Delete this item?" onClose={() => setConfirm(false)} onConfirm={() => { setConfirm(false); toast.success('Deleted (demo)') }} />
    </>
  )
}
