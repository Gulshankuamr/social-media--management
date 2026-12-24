import { useState } from 'react'
import toast from 'react-hot-toast'
import { FiImage, FiUpload, FiLink } from 'react-icons/fi'
import { z } from 'zod'
import { Button, Chips, Input, PageHeader, State } from '@/shared/ui'
import { useAddMedia, useMedia } from '../queries/mediaQueries'
export default function MediaLibrary() {
  const query = useMedia()
  const add = useAddMedia()
  const [source, setSource] = useState('Cloudinary')
  const [url, setUrl] = useState('')
  const upload = (file) => {
    if (!file) return
    if (!/^(image|video)\//.test(file.type) || file.size > 50 * 1024 * 1024) return toast.error('Image or video up to 50 MB only')
    add.mutate({ file, source })
  }
  const addUrl = () => (z.url().startsWith('https://').safeParse(url).success ? add.mutate({ url, source }, { onSuccess: () => setUrl('') }) : toast.error('Enter a valid https link'))
  return (
    <>
      <PageHeader title="Media" subtitle="Cloudinary, Google Drive and external links" />
      <div className="card mb-4 space-y-3">
        <Chips options={['Cloudinary', 'Google Drive', 'External URL']} value={source} onChange={setSource} />
        {source === 'Cloudinary' ? <Input label="Upload file" type="file" accept="image/*,video/*" onChange={(e) => upload(e.target.files[0])} disabled={add.isPending} />
          : <div className="flex flex-wrap items-end gap-3"><div className="min-w-64 flex-1"><Input label={`${source} link`} value={url} onChange={(e) => setUrl(e.target.value)} /></div><Button icon={source === 'Google Drive' ? FiUpload : FiLink} onClick={addUrl} disabled={add.isPending}>Add media</Button></div>}
      </div>
      <State query={query} empty="No media yet. Upload your first file.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{query.data?.map((m) => <div key={m.id} className="card"><div className="mb-3 grid h-28 place-items-center rounded-xl bg-mint/15"><FiImage className="size-8" /></div><p className="truncate font-semibold">{m.name}</p><p className="text-xs text-soft">{m.source}</p></div>)}</div>
      </State>
    </>
  )
}
