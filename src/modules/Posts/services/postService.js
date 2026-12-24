import api, { isMock, unwrap } from '@/services/axiosInstance'
import { API } from '@/constants'
import { db, fake } from '@/mocks/db'
export const getPosts = () => isMock ? fake(db.posts) : unwrap(api.get(API.POSTS))
export const getPost = (id) => isMock ? fake(db.posts.find((p) => p.id === id) ?? null) : unwrap(api.get(API.POST(id)))
/* mode: draft | publish | schedule */
export async function savePost({ id, mode, file, ...body }) {
  if (!isMock) {
    if (file) {
      const form = new FormData(); form.append('file', file)
      const media = await unwrap(api.post(API.UPLOAD, form, { timeout: 0 }))
      body.mediaId = media.id
    }
    const post = await unwrap(id ? api.patch(API.POST(id), body) : api.post(API.POSTS, body))
    if (mode === 'publish') await unwrap(api.post(API.PUBLISH(post.id)))
    if (mode === 'schedule') await unwrap(api.post(API.SCHEDULE(post.id), { scheduledAt: body.scheduledAt }))
    return post
  }
  const status = { draft: 'draft', publish: 'queued', schedule: 'scheduled' }[mode]
  const post = { ...body, id: id ?? crypto.randomUUID(), status, platforms: body.platforms.map((platform) => ({ id: crypto.randomUUID(), platform, status })) }
  db.posts = id ? db.posts.map((p) => (p.id === id ? post : p)) : [post, ...db.posts]
  return fake(post)
}
export const retryPlatform = (id) => {
  if (!isMock) return unwrap(api.post(API.RETRY(id)))
  db.posts.forEach((p) => p.platforms.forEach((x) => { if (x.id === id) { x.status = 'queued'; x.error = null; p.status = 'queued' } }))
  return fake({})
}
export const deletePost = (id) => {
  if (!isMock) return unwrap(api.delete(API.POST(id)))
  db.posts = db.posts.filter((p) => p.id !== id)
  return fake({})
}
export const cancelPost = (id) => {
  if (!isMock) return unwrap(api.post(API.CANCEL(id)))
  db.posts.filter((p) => p.id === id).forEach((p) => { p.status = 'cancelled'; p.platforms.forEach((x) => { x.status = 'cancelled' }) })
  return fake({})
}
