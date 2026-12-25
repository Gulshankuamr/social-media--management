import { useMemo, useState } from 'react'
import { FiArrowDown, FiArrowUp, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { Button } from '../actions/Button'
import { SearchInput } from '../forms/SearchInput'

export function DataTable({
  columns = [],
  data = [],
  pageSize = 8,
  searchable = false,
  searchPlaceholder = 'Search table...',
  filters,
  selectable = false,
  selectedIds,
  onSelectionChange,
  loading = false,
  emptyMessage = 'No matching records.',
  className = '',
}) {
  const [page, setPage] = useState(1)
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState({ key: null, dir: 'asc' })
  const [internalSelected, setInternalSelected] = useState([])

  const selected = selectedIds ?? internalSelected
  const setSelected = onSelectionChange ?? setInternalSelected

  const processed = useMemo(() => {
    let list = [...data]
    if (searchable && query.trim()) {
      const q = query.trim().toLowerCase()
      list = list.filter((row) =>
        columns.some((c) => {
          const val = row[c.key]
          return val !== null && val !== undefined && String(val).toLowerCase().includes(q)
        }),
      )
    }
    if (sort.key) {
      list.sort((a, b) => {
        const av = a[sort.key] ?? ''
        const bv = b[sort.key] ?? ''
        if (typeof av === 'number' && typeof bv === 'number') {
          return sort.dir === 'asc' ? av - bv : bv - av
        }
        return sort.dir === 'asc'
          ? String(av).localeCompare(String(bv))
          : String(bv).localeCompare(String(av))
      })
    }
    return list
  }, [data, columns, searchable, query, sort])

  const pages = Math.max(1, Math.ceil(processed.length / pageSize))
  const current = Math.min(page, pages)
  const rows = processed.slice((current - 1) * pageSize, current * pageSize)

  const toggleSort = (col) => {
    if (!col.sortable) return
    setSort((prev) =>
      prev.key === col.key
        ? { key: col.key, dir: prev.dir === 'asc' ? 'desc' : 'asc' }
        : { key: col.key, dir: 'asc' },
    )
  }

  const allOnPageSelected = rows.length > 0 && rows.every((r) => selected.includes(r.id))
  const toggleAll = () => {
    const ids = rows.map((r) => r.id)
    if (allOnPageSelected) setSelected(selected.filter((id) => !ids.includes(id)))
    else setSelected(Array.from(new Set([...selected, ...ids])))
  }
  const toggleRow = (id) => {
    setSelected(selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id])
  }

  return (
    <div className={`card !p-3 ${className}`}>
      {(searchable || filters || (selectable && selected.length > 0)) && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex flex-wrap items-center gap-2">
            {searchable && (
              <SearchInput
                size="sm"
                placeholder={searchPlaceholder}
                value={query}
                onChange={(v) => { setQuery(v); setPage(1) }}
              />
            )}
            {filters}
          </div>
          {selectable && selected.length > 0 && (
            <span className="rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold text-text">
              {selected.length} selected
            </span>
          )}
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] border-separate border-spacing-y-1 text-left text-sm">
          <thead className="text-xs text-muted">
            <tr>
              {selectable && (
                <th className="w-10 px-3 py-2">
                  <input
                    type="checkbox"
                    aria-label="Select all rows"
                    checked={allOnPageSelected}
                    onChange={toggleAll}
                    className="size-4 cursor-pointer accent-(--secondary) dark:accent-(--primary)"
                  />
                </th>
              )}
              {columns.map((c) => (
                <th key={c.key} className="px-4 py-2 font-semibold">
                  {c.sortable ? (
                    <button
                      type="button"
                      onClick={() => toggleSort(c)}
                      className="inline-flex cursor-pointer items-center gap-1 hover:text-text"
                    >
                      {c.title}
                      {sort.key === c.key && (sort.dir === 'asc' ? <FiArrowUp className="size-3.5" /> : <FiArrowDown className="size-3.5" />)}
                    </button>
                  ) : (
                    c.title
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: Math.min(pageSize, 4) }).map((_, i) => (
                <tr key={`sk-${i}`}>
                  <td colSpan={columns.length + (selectable ? 1 : 0)} className="px-4 py-3">
                    <div className="h-6 animate-pulse rounded-xl bg-neutral-soft" />
                  </td>
                </tr>
              ))
            ) : (
              rows.map((row) => (
                <tr key={row.id} className="transition hover:bg-primary/15">
                  {selectable && (
                    <td className="border-t border-border px-3 py-3 first:rounded-l-2xl">
                      <input
                        type="checkbox"
                        aria-label={`Select row ${row.id}`}
                        checked={selected.includes(row.id)}
                        onChange={() => toggleRow(row.id)}
                        className="size-4 cursor-pointer accent-(--secondary) dark:accent-(--primary)"
                      />
                    </td>
                  )}
                  {columns.map((c) => (
                    <td key={c.key} className="border-t border-border px-4 py-3 first:rounded-l-2xl last:rounded-r-2xl">
                      {c.render ? c.render(row) : row[c.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {!loading && !processed.length && <p className="p-6 text-center text-sm text-muted">{emptyMessage}</p>}

      {!loading && pages > 1 && (
        <div className="mt-3 flex items-center justify-end gap-3 text-sm text-text">
          <Button variant="ghost" size="sm" icon={FiChevronLeft} aria-label="Previous page" disabled={current === 1} onClick={() => setPage(current - 1)} />
          <span className="font-medium">{current} / {pages}</span>
          <Button variant="ghost" size="sm" icon={FiChevronRight} aria-label="Next page" disabled={current === pages} onClick={() => setPage(current + 1)} />
        </div>
      )}
    </div>
  )
}
