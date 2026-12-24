import { useState } from 'react'
import { PLATFORMS } from '@/constants'
import { Button, ConfirmModal, PageHeader, State, StatusBadge } from '@/shared/ui'
import { useAccountAction, useAccounts } from '../queries/accountQueries'
import { connectAccount, disconnectAccount } from '../services/accountService'
export default function AccountList() {
  const [target, setTarget] = useState(null)
  const query = useAccounts()
  const connect = useAccountAction(connectAccount)
  const disconnect = useAccountAction(disconnectAccount)
  return (
    <>
      <PageHeader title="Social accounts" subtitle="Connect the pages you publish to">
        {Object.entries(PLATFORMS).map(([key, name]) => <Button key={key} variant="ghost" onClick={() => connect.mutate(key)}>Connect {name}</Button>)}
      </PageHeader>
      <State query={query} empty="No account connected. Connect one to start posting.">
        <div className="grid gap-4 md:grid-cols-3">{query.data?.map((a) => (
          <div key={a.id} className="card space-y-3"><p className="font-display text-xl font-semibold">{PLATFORMS[a.platform]}</p><p className="text-soft">{a.name}</p><StatusBadge status={a.status} />
            <Button variant="ghost" className="w-full" onClick={() => setTarget(a)}>Disconnect</Button></div>
        ))}</div>
      </State>
      <ConfirmModal open={!!target} title={`Disconnect ${target?.name}?`} confirmLabel="Disconnect" onClose={() => setTarget(null)} onConfirm={() => { disconnect.mutate(target.id); setTarget(null) }} />
    </>
  )
}
