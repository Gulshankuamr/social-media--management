import { useQuery } from '@tanstack/react-query'
import { getLogs } from '../services/logService'
export const useLogs = () => useQuery({ queryKey: ['logs'], queryFn: getLogs })
