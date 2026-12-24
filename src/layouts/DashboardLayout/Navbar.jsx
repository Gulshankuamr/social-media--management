import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { FiSun, FiMoon, FiDroplet, FiBell, FiSearch } from 'react-icons/fi'
import { menu } from './menuConfig'
import { useTheme } from '@/context/ThemeContext'
import { useAuth } from '@/auth/useAuth'
import { usePosts } from '@/modules/Posts/queries/postQueries'
import { Avatar } from '@/shared/ui'
const COLORS = { emerald: '#1f8a5f', plum: '#8a2f7a', burgundy: '#8a2440', crimson: '#b02a2a', sunset: '#b55a1c' }
const round = 'relative grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border border-line bg-glass hover:bg-mint/20'
export default function Navbar() {
  const [bell, setBell] = useState(false)
  const [colorOpen, setColorOpen] = useState(false)
  const [q, setQ] = useState('')
  const colorRef = useRef(null)
  const { theme, toggle, accent, setAccent } = useTheme()
  const { user } = useAuth()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const failed = (usePosts().data ?? []).filter((p) => p.platforms.some((x) => x.status === 'failed'))
  const current = menu.find((m) => m.path !== '/' && pathname.startsWith(m.path)) ?? menu[0]

  useEffect(() => {
    if (!colorOpen) return
    const onDown = (e) => {
      if (colorRef.current && !colorRef.current.contains(e.target)) setColorOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setColorOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [colorOpen])

  return (
    <header className="card sticky top-3 z-20 mb-6 flex items-center gap-2 !rounded-full !px-4 !py-2">
      <p className="mr-auto truncate text-sm font-semibold">{current.title}</p>
      <form className="hidden w-72 items-center gap-2 rounded-full border border-line px-3 py-2 lg:flex" onSubmit={(e) => { e.preventDefault(); navigate(`/posts?q=${encodeURIComponent(q)}`) }}>
        <FiSearch /><input aria-label="Search posts" placeholder="Search posts" value={q} onChange={(e) => setQ(e.target.value)} className="w-full bg-transparent text-sm outline-none" />
      </form>
      <span className="hidden text-sm text-soft xl:block">{new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}</span>
      <div className="relative" ref={colorRef}>
        <button type="button" onClick={() => { setColorOpen((o) => !o); setBell(false) }} aria-label="Choose colour" aria-expanded={colorOpen} className={round}><FiDroplet /></button>
        {colorOpen && (
          <div className="absolute right-0 top-12 z-30 flex items-center gap-2 rounded-full border border-line bg-(--bg)/95 p-2 shadow-xl backdrop-blur-md">
            {Object.entries(COLORS).map(([name, hex]) => (
              <button
                key={name}
                type="button"
                onClick={() => { setAccent(name); setColorOpen(false) }}
                aria-label={name}
                title={name.charAt(0).toUpperCase() + name.slice(1)}
                aria-pressed={accent === name}
                className={`size-7 shrink-0 cursor-pointer rounded-full transition hover:scale-110 ${accent === name ? 'ring-2 ring-mint ring-offset-2 ring-offset-(--bg)' : ''}`}
                style={{ background: hex }}
              />
            ))}
          </div>
        )}
      </div>
      <button onClick={toggle} aria-label="Toggle light or dark mode" className={round}>{theme === 'dark' ? <FiSun /> : <FiMoon />}</button>
      <div className="relative">
        <button onClick={() => { setBell((b) => !b); setColorOpen(false) }} aria-label="Notifications" aria-expanded={bell} className={round}><FiBell />{failed.length > 0 && <i className="absolute right-2 top-2 size-2 rounded-full bg-rose-500" />}</button>
        {bell && <div className="absolute right-0 top-12 w-64 rounded-2xl border border-line bg-(--bg) p-3 text-sm shadow-xl">
          {failed.length ? failed.map((p) => <Link key={p.id} to="/status" onClick={() => setBell(false)} className="block rounded-xl p-2 hover:bg-mint/15">Publishing failed: {p.title}</Link>) : <p>No new notifications.</p>}
        </div>}
      </div>
      <Avatar name={user?.name} />
    </header>
  )
}
