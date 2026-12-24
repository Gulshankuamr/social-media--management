import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import * as s from '../services/userService'
export const useUsers = () => useQuery({ queryKey: ['users'], queryFn: s.getUsers })
export const useAddUser = () => {
  const qc = useQueryClient()
  return useMutation({ mutationFn: s.addUser, onSuccess: () => { toast.success('User added'); qc.invalidateQueries({ queryKey: ['users'] }) } })
}
