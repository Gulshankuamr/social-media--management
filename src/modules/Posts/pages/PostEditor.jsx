import { useNavigate, useParams } from 'react-router'
import { PageHeader } from '@/shared/ui'
import { useAccounts } from '@/modules/SocialAccounts/queries/accountQueries'
import { usePost, useSavePost } from '../queries/postQueries'
import { applyServerErrors } from '@/utils/serverErrors'
import PostForm from '../forms/PostForm'
const local = (v) => (v ? new Date(new Date(v) - new Date(v).getTimezoneOffset() * 60000).toISOString().slice(0, 16) : '')
export default function PostEditor() {
  const { id } = useParams()
  const navigate = useNavigate()
  const post = usePost(id)
  const accounts = useAccounts()
  const save = useSavePost()
  if (accounts.isLoading || post.isLoading) return <p>Loading...</p>
  if (accounts.isError || post.isError || (id && !post.data)) return <p>Could not load this post.</p>
  const p = post.data
  const initial = p && { title: p.title, caption: p.caption, mediaUrl: p.mediaUrl ?? '', scheduledAt: local(p.scheduledAt), platforms: p.platforms.map((x) => x.platform) }
  return (
    <>
      <PageHeader title={id ? 'Edit post' : 'New post'} subtitle="Write once, publish to each platform" />
      <PostForm key={id ?? 'new'} initial={initial} accounts={accounts.data} saving={save.isPending} onSave={(d, setError) => save.mutate({ ...d, id }, { onSuccess: () => navigate('/posts'), onError: (err) => applyServerErrors(err, setError) })} />
    </>
  )
}
