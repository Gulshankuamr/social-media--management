import api, { isMock, unwrap } from '@/services/axiosInstance'
import { API } from '@/constants'
import { db, fake } from '@/mocks/db'
export const getMedia = () => isMock ? fake(db.media) : unwrap(api.get(API.MEDIA))
export const addMedia = ({ file, url, source }) => {
  if (!isMock) {
    const form = new FormData()
    if (file) form.append('file', file); else form.append('url', url)
    form.append('source', source)
    return unwrap(api.post(API.UPLOAD, form, { timeout: 0 }))
  }
  db.media.unshift({ id: crypto.randomUUID(), name: file?.name ?? url, source })
  return fake({})
}
