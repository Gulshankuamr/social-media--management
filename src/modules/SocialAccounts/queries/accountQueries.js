import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import * as s from '../services/accountService'
export const useAccounts = () => useQuery({ queryKey: ['accounts'], queryFn: s.getAccounts })
export const useAccountAction = (fn) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: fn,
    onSuccess: (data) => { if (data?.url) window.location.assign(data.url); else qc.invalidateQueries({ queryKey: ['accounts'] }) },
    onError: (e) => toast.error(e.response?.data?.message ?? 'Action failed'),
  })
}
