const day = (n, h = 10) => { const d = new Date(); d.setDate(d.getDate() + n); d.setHours(h, 0, 0, 0); return d.toISOString() }
const t = (platform, status, error) => ({ id: crypto.randomUUID(), platform, status, error })
export const db = {
  media: [{ id: 'm1', name: 'offer-banner.png', source: 'Cloudinary' }, { id: 'm2', name: 'launch-video.mp4', source: 'Google Drive' }],
  users: [{ id: 'u1', name: 'Admin User', email: 'admin@example.com', role: 'Administrator' }, { id: 'u2', name: 'Content Person', email: 'content@example.com', role: 'Content Manager' }],
  accounts: [
    { id: 'a1', platform: 'facebook', name: 'Demo Business Page', status: 'connected' },
    { id: 'a2', platform: 'instagram', name: '@demo.studio', status: 'connected' },
  ],
  posts: [
    { id: '1', title: 'Christmas offer', caption: 'Holiday offer is live.', status: 'scheduled', scheduledAt: day(1), platforms: [t('facebook', 'scheduled'), t('instagram', 'scheduled')] },
    { id: '2', title: 'Product launch', caption: 'Say hello to our new product.', status: 'failed', scheduledAt: day(-1), platforms: [t('facebook', 'published'), t('instagram', 'failed', 'Image format not supported')] },
    { id: '3', title: 'New year wishes', caption: 'Happy new year!', status: 'draft', scheduledAt: null, platforms: [t('facebook', 'draft')] },
  ],
  logs: [
    { id: 'l1', post: 'Product launch', platform: 'facebook', status: 'published', message: 'Published', at: day(-1) },
    { id: 'l2', post: 'Product launch', platform: 'instagram', status: 'failed', message: 'Image format not supported', at: day(-1) },
  ],
}
export const fake = (value) => new Promise((r) => setTimeout(() => r(structuredClone(value)), 300))
