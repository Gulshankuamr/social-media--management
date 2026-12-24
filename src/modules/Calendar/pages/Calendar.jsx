import { useState } from 'react'
import { FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi'
import { Button, ConfirmModal, PageHeader, State } from '@/shared/ui'
import { formatDate, timeZone } from '@/utils/formatDate'
import { useCancelPost, usePosts } from '@/modules/Posts/queries/postQueries'
export default function Calendar() {
  const query = usePosts()
  const cancel = useCancelPost()
  const [month, setMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1))
  const [target, setTarget] = useState(null)
  const y = month.getFullYear(), m = month.getMonth()
  const scheduled = (query.data ?? []).filter((p) => p.status === 'scheduled')
  const on = (d) => scheduled.filter((p) => new Date(p.scheduledAt).toDateString() === new Date(y, m, d).toDateString())
  return (
    <>
      <PageHeader title={formatDate(month, { month: 'long', year: 'numeric' })} subtitle={`Times in ${timeZone}`}>
        <Button variant="ghost" icon={FiChevronLeft} aria-label="Previous month" onClick={() => setMonth(new Date(y, m - 1, 1))} />
        <Button variant="ghost" icon={FiChevronRight} aria-label="Next month" onClick={() => setMonth(new Date(y, m + 1, 1))} />
      </PageHeader>
      <State query={{ ...query, data: [1] }} empty="">
        <div className="card overflow-x-auto !p-3"><div className="grid min-w-[700px] grid-cols-7 gap-1 text-sm">
          {'Sun Mon Tue Wed Thu Fri Sat'.split(' ').map((d) => <b key={d} className="p-2 text-xs text-soft">{d}</b>)}
          {Array.from({ length: month.getDay() }, (_, i) => <span key={`x${i}`} />)}
          {Array.from({ length: new Date(y, m + 1, 0).getDate() }, (_, i) => i + 1).map((d) => (
            <div key={d} className={`min-h-24 rounded-xl border p-2 ${new Date(y, m, d).toDateString() === new Date().toDateString() ? 'border-mint bg-mint/15' : 'border-line'}`}>{d}
              {on(d).map((p) => <div key={p.id} className="mt-1 flex items-center gap-1 rounded-lg bg-mint/25 px-2 py-1 text-xs"><span className="mr-auto truncate" title={formatDate(p.scheduledAt)}>{p.title}</span><button aria-label={`Cancel ${p.title}`} onClick={() => setTarget(p)} className="cursor-pointer"><FiX /></button></div>)}
            </div>
          ))}
        </div></div>
      </State>
      <ConfirmModal open={!!target} title={`Cancel schedule for "${target?.title}"?`} confirmLabel="Cancel schedule" onClose={() => setTarget(null)} onConfirm={() => { cancel.mutate(target.id); setTarget(null) }} />
    </>
  )
}
