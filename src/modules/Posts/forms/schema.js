import { z } from 'zod'
export const schema = z.object({
  title: z.string().min(3, 'Title is required'),
  caption: z.string().min(1, 'Caption is required'),
  platforms: z.array(z.string()).min(1, 'Choose at least one platform'),
  mediaUrl: z.union([z.url('Enter a valid URL'), z.literal('')]),
  scheduledAt: z.string(),
})
export const defaultValues = { title: '', caption: '', platforms: [], mediaUrl: '', scheduledAt: '' }
