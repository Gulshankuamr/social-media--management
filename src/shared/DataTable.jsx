import { useState } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { Button } from './Button'
export function DataTable({ columns, data, pageSize = 8 }) {
  const [page, setPage] = useState(1)
  const pages = Math.max(1, Math.ceil(data.length / pageSize))
  const current = Math.min(page, pages)
  return (
    <div className="card !p-3">
      <div className="overflow-x-auto"><table className="w-full min-w-[680px] border-separate border-spacing-y-1 text-left text-sm">
        <thead className="text-xs text-soft"><tr>{columns.map((c) => <th key={c.key} className="px-4 py-2 font-semibold">{c.title}</th>)}</tr></thead>
        <tbody>{data.slice((current - 1) * pageSize, current * pageSize).map((row) => <tr key={row.id} className="hover:bg-mint/15">{columns.map((c) => <td key={c.key} className="border-t border-line px-4 py-3 first:rounded-l-2xl last:rounded-r-2xl">{c.render ? c.render(row) : row[c.key]}</td>)}</tr>)}</tbody>
      </table></div>
      {!data.length && <p className="p-6 text-center text-soft">No matching records.</p>}
      {pages > 1 && <div className="mt-3 flex items-center justify-end gap-3 text-sm">
        <Button variant="ghost" icon={FiChevronLeft} aria-label="Previous page" disabled={current === 1} onClick={() => setPage(current - 1)} />{current} / {pages}
        <Button variant="ghost" icon={FiChevronRight} aria-label="Next page" disabled={current === pages} onClick={() => setPage(current + 1)} /></div>}
    </div>
  )
}
