import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { FiPlus } from 'react-icons/fi'
import { PLATFORMS } from '@/constants'
import { ActionButton, Chips, ConfirmModal, DataTable, Modal, PageHeader, SearchInput, State, StatusBadge } from '@/shared/ui'
import { formatDate } from '@/utils/formatDate'
import { useDeletePost, usePosts, useRetry } from '../queries/postQueries'
export default function PostList() {
  const query = usePosts()
  const retry = useRetry()
  const remove = useDeletePost()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [search, setSearch] = useState(params.get('q') ?? '')
  const [filter, setFilter] = useState('all')
  const [view, setView] = useState(null)
  const [target, setTarget] = useState(null)
  const rows = (query.data ?? []).filter((p) => (filter === 'all' || p.status === filter) && p.title.toLowerCase().includes(search.toLowerCase()))
  const columns = [
    { key: 'title', title: 'Post', render: (p) => <b>{p.title}</b> },
    { key: 'when', title: 'Scheduled', render: (p) => formatDate(p.scheduledAt) },
    { key: 'platforms', title: 'Status by platform', render: (p) => <div className="flex flex-wrap gap-2">{p.platforms.map((x) => (
      <span key={x.id} title={x.error ?? ''}><StatusBadge status={x.status} label={PLATFORMS[x.platform]} />{x.status === 'failed' && <button className="ml-1 cursor-pointer text-xs underline" onClick={() => retry.mutate(x.id)}>Retry</button>}</span>
    ))}</div> },
    { key: 'actions', title: 'Actions', render: (p) => <div className="flex gap-2">
      <ActionButton action="view" onClick={() => setView(p)} />
      {['draft', 'scheduled'].includes(p.status) && <><ActionButton action="edit" onClick={() => navigate(`/posts/edit/${p.id}`)} /><ActionButton action="delete" onClick={() => setTarget(p)} /></>}
    </div> },
  ]
  return (
    <>
      <PageHeader title="Posts" subtitle="Drafts, scheduled and published"><Link to="/posts/create" className="flex h-11 items-center gap-2 rounded-full bg-linear-to-br from-mint2 to-mint px-5 text-sm font-semibold text-forest"><FiPlus />Create post</Link></PageHeader>
      <div className="mb-4 flex flex-wrap gap-3"><SearchInput value={search} onChange={setSearch} placeholder="Search posts" /><Chips options={['all', 'draft', 'scheduled', 'published', 'failed']} value={filter} onChange={setFilter} /></div>
      <State query={query} empty="No posts yet. Create your first post."><DataTable columns={columns} data={rows} /></State>
      <Modal open={!!view} title={view?.title} onClose={() => setView(null)}><p className="whitespace-pre-wrap">{view?.caption}</p></Modal>
      <ConfirmModal open={!!target} title={`Delete "${target?.title}"?`} onClose={() => setTarget(null)} onConfirm={() => { remove.mutate(target.id); setTarget(null) }} />
    </>
  )
}
