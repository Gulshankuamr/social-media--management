import { Link } from 'react-router'
import { motion } from 'motion/react'
import { FiCalendar as CalendarDays, FiPlus as Plus } from 'react-icons/fi'
import { useAuth } from '@/auth/useAuth'
import { PageHeader, State, StatusBadge } from '@/shared/ui'
import { formatDate } from '@/utils/formatDate'
import { usePosts } from '@/modules/Posts/queries/postQueries'
import { PLATFORMS } from '@/constants'
const trend = [31, 28, 35, 33, 41, 38, 45, 42] // demo data: backend me stats endpoint nahi hai
const line = trend.map((v, i) => `${i ? 'L' : 'M'}${(i * 700) / 7},${200 - v * 3.6}`).join(' ')
export default function Dashboard() {
  const { user } = useAuth()
  const query = usePosts()
  const posts = query.data ?? []
  const targets = posts.flatMap((p) => p.platforms)
  const count = (s) => targets.filter((t) => t.status === s).length
  const done = count('published') + count('failed')
  const rate = done ? Math.round((count('published') / done) * 100) : 0
  const hour = new Date().getHours()
  const greet = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  return (
    <>
      <PageHeader title={`${greet}, ${user.name}`} subtitle={`${count('scheduled')} scheduled and ${count('failed')} failed publishes need your eye.`}>
        <Link to="/calendar" className="flex h-11 items-center gap-2 rounded-full border border-line bg-glass px-5 text-sm"><CalendarDays className="size-4" />Calendar</Link>
        <Link to="/posts/create" className="flex h-11 items-center gap-2 rounded-full bg-mint px-5 text-sm font-semibold text-forest"><Plus className="size-4" />Create post</Link>
      </PageHeader>
      <div className="grid gap-4 xl:grid-cols-3">
        <section className="card xl:col-span-2"><p className="text-sm text-gold dark:text-gold">Publishing activity (sample data)</p><p className="font-display text-3xl font-semibold">{trend.at(-1)} posts</p>
          <svg viewBox="-4 0 708 204" className="mt-4 w-full text-emerald-600 dark:text-mint" role="img" aria-label="Posts per month, May to December">
            <path d={`${line} L700,200 L0,200Z`} fill="currentColor" opacity=".18" />
            <motion.path d={line} fill="none" stroke="currentColor" strokeWidth="2.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1 }} />
          </svg>
          <div className="flex justify-between text-xs text-soft">{'May Jun Jul Aug Sep Oct Nov Dec'.split(' ').map((m) => <span key={m}>{m}</span>)}</div></section>
        <section className="card text-center"><h2 className="text-left font-semibold">Success rate</h2>
          <svg viewBox="0 0 200 120" className="mx-auto mt-6 w-full max-w-72" role="img" aria-label={`${rate}% published successfully`}>
            <path d="M20 100a80 80 0 0 1 160 0" fill="none" stroke="var(--line)" strokeWidth="14" strokeLinecap="round" />
            <motion.path d="M20 100a80 80 0 0 1 160 0" fill="none" stroke="var(--hue)" strokeWidth="14" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: rate / 100 }} />
            <text x="100" y="95" textAnchor="middle" fill="currentColor" className="font-display text-2xl font-semibold">{rate}%</text>
          </svg><p className="text-sm text-soft">{count('published')} published of {done} finished attempts</p></section>
      </div>
      <div className="my-4 grid grid-cols-2 gap-4 lg:grid-cols-4">{['scheduled', 'published', 'failed', 'draft'].map((s) => (
        <div key={s} className="card"><p className="text-sm capitalize text-soft">{s}</p><p className="font-display text-3xl font-semibold">{count(s)}</p></div>
      ))}</div>
      <h2 className="mb-3 font-semibold">Recent posts</h2>
      <State query={query} empty="No posts yet.">
        <div className="card">{posts.slice(0, 5).map((p) => (
          <div key={p.id} className="flex flex-wrap items-center gap-3 border-b border-line py-3 last:border-0"><div className="mr-auto"><p className="font-semibold">{p.title}</p><p className="text-sm text-soft">{formatDate(p.scheduledAt)}</p></div>
            {p.platforms.map((x) => <StatusBadge key={x.id} status={x.status} label={PLATFORMS[x.platform]} />)}</div>
        ))}</div>
      </State>
    </>
  )
}
