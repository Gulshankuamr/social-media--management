import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import * as s from '../services/mediaService'
export const useMedia = () => useQuery({ queryKey: ['media'], queryFn: s.getMedia })
export const useAddMedia = () => {
  const qc = useQueryClient()
  return useMutation({ mutationFn: s.addMedia, onSuccess: () => { toast.success('Media added'); qc.invalidateQueries({ queryKey: ['media'] }) }, onError: (e) => toast.error(e.response?.data?.message ?? 'Upload failed') })
}
