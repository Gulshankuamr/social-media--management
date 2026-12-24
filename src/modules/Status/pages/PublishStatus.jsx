import { useState } from 'react'
import { PLATFORMS } from '@/constants'
import { ActionButton, Chips, DataTable, PageHeader, State, StatusBadge } from '@/shared/ui'
import { usePosts, useRetry } from '@/modules/Posts/queries/postQueries'
export default function PublishStatus() {
  const query = usePosts()
  const retry = useRetry()
  const [filter, setFilter] = useState('all')
  const rows = (query.data ?? []).flatMap((p) => p.platforms.map((x) => ({ ...x, title: p.title }))).filter((x) => filter === 'all' || x.status === filter)
  const columns = [
    { key: 'title', title: 'Post' },
    { key: 'platform', title: 'Platform', render: (x) => PLATFORMS[x.platform] },
    { key: 'status', title: 'Status', render: (x) => <StatusBadge status={x.status} /> },
    { key: 'error', title: 'Error', render: (x) => x.error ?? '-' },
    { key: 'a', title: 'Action', render: (x) => x.status === 'failed' && <ActionButton action="update" withLabel disabled={retry.isPending} onClick={() => retry.mutate(x.id)}>Retry</ActionButton> },
  ]
  return (<><PageHeader title="Publishing status" subtitle="Each platform is tracked separately" /><div className="mb-4"><Chips options={['all', 'scheduled', 'queued', 'published', 'failed']} value={filter} onChange={setFilter} /></div><State query={query} empty="Nothing to publish yet."><DataTable columns={columns} data={rows} /></State></>)
}
