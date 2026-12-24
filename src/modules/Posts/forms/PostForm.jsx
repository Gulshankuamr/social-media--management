import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { PLATFORMS } from '@/constants'
import { Button, Input } from '@/shared/ui'
import { timeZone } from '@/utils/formatDate'
import { schema, defaultValues } from './schema'
export default function PostForm({ initial, accounts, onSave, saving }) {
  const [file, setFile] = useState(null)
  const { register, control, handleSubmit, setError, formState: { errors } } = useForm({ resolver: zodResolver(schema), defaultValues: initial ?? defaultValues })
  const [title, caption, mediaUrl] = useWatch({ control, name: ['title', 'caption', 'mediaUrl'] })
  const save = (mode) => handleSubmit((d) => {
    if (mode === 'schedule' && !(new Date(d.scheduledAt) > new Date())) return setError('scheduledAt', { message: 'Pick a future date and time' })
    onSave({ ...d, mode, file, scheduledAt: mode === 'schedule' ? new Date(d.scheduledAt).toISOString() : null }, setError)
  })
  const connected = [...new Set(accounts.map((a) => a.platform))]
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <form className="card space-y-4 lg:col-span-2" onSubmit={(e) => e.preventDefault()}>
        <Input label="Title" error={errors.title?.message} {...register('title')} />
        <Input label="Caption" as="textarea" rows={5} error={errors.caption?.message} {...register('caption')} />
        <fieldset><legend className="mb-2 text-sm text-soft">Platforms</legend><div className="flex flex-wrap gap-3">
          {connected.map((p) => <label key={p} className="flex items-center gap-2 rounded-full border border-line px-4 py-2"><input type="checkbox" value={p} {...register('platforms')} />{PLATFORMS[p]}</label>)}
        </div>{errors.platforms && <p className="text-xs text-rose-500">{errors.platforms.message}</p>}</fieldset>
        <Input label="Upload image or video" type="file" accept="image/*,video/*" onChange={(e) => setFile(e.target.files[0])} />
        <Input label="Or media link (Cloudinary, Drive or other URL)" error={errors.mediaUrl?.message} {...register('mediaUrl')} />
        <Input label={`Schedule time (${timeZone})`} type="datetime-local" error={errors.scheduledAt?.message} {...register('scheduledAt')} />
        <div className="flex flex-wrap gap-3">
          <Button variant="ghost" disabled={saving} onClick={save('draft')}>Save draft</Button>
          <Button variant="ghost" disabled={saving} onClick={save('schedule')}>Schedule</Button>
          <Button disabled={saving} onClick={save('publish')}>Publish now</Button>
        </div>
      </form>
      <aside className="card h-fit"><p className="mb-3 text-sm text-soft">Preview</p><h2 className="font-display text-xl font-semibold">{title || 'Post title'}</h2>
        <p className="my-3 whitespace-pre-wrap">{caption || 'Your caption appears here.'}</p>
        {file ? <p className="text-sm text-soft">File: {file.name}</p> : mediaUrl && <img src={mediaUrl} alt="Media preview" className="rounded-xl" />}</aside>
    </div>
  )
}
