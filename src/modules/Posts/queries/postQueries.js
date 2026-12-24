import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import * as s from '../services/postService'
export const usePosts = () => useQuery({ queryKey: ['posts'], queryFn: s.getPosts })
export const usePost = (id) => useQuery({ queryKey: ['posts', id], queryFn: () => s.getPost(id), enabled: !!id })
const usePostMutation = (mutationFn, message) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn,
    onSuccess: () => { toast.success(message); qc.invalidateQueries({ queryKey: ['posts'] }) },
    onError: (e) => toast.error(e.response?.data?.message ?? 'Action failed'),
  })
}
export const useSavePost = () => usePostMutation(s.savePost, 'Post saved')
export const useRetry = () => usePostMutation(s.retryPlatform, 'Retry queued')
export const useDeletePost = () => usePostMutation(s.deletePost, 'Post deleted')
export const useCancelPost = () => usePostMutation(s.cancelPost, 'Schedule cancelled')
