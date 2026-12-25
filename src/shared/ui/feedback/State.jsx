import { EmptyState } from './EmptyState'
import { ErrorState } from './ErrorState'
import { Loader } from './Loader'

export function State({ query, empty, children }) {
  if (query.isLoading) {
    return (
      <div className="card flex items-center justify-center py-8">
        <Loader label="Loading..." />
      </div>
    )
  }
  if (query.isError) {
    return <ErrorState onRetry={() => query.refetch?.()} />
  }
  if (!query.data?.length) {
    return <EmptyState title={empty || 'Nothing here yet'} />
  }
  return children
}
