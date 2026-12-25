import { FiClock } from 'react-icons/fi'
import { AlertPopup, Badge, EmptyState, PageHeader } from '@/shared/ui'

export default function Approvals() {
  return (
    <>
      <PageHeader title="Customer Approvals" subtitle="Review and approve newly registered customer accounts">
        <Badge variant="warning" dot>API pending</Badge>
      </PageHeader>
      <div className="space-y-4">
        <AlertPopup
          variant="info"
          title="API pending"
          message="Customer approval endpoints are not available from the backend yet. No mock data is shown here."
        />
        <EmptyState
          icon={FiClock}
          title="Waiting for backend approval API"
          description="Once the backend exposes list/approve/reject endpoints for pending customers, this page will connect directly."
        />
      </div>
    </>
  )
}
