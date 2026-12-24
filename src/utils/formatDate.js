export const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone
export const formatDate = (v, o = { dateStyle: 'medium', timeStyle: 'short' }) => (v ? new Intl.DateTimeFormat('en-IN', o).format(new Date(v)) : '-')
