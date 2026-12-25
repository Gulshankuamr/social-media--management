import { useNavigate } from 'react-router'
import { FiShieldOff } from 'react-icons/fi'
import { Button, EmptyState } from '@/shared/ui'
import { useAuth } from '../useAuth'
import { getHomeRoute, isKnownRole } from '@/constants/roleAccess'

export default function NotAuthorized() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const canGoHome = isKnownRole(user?.role)

  return (
    <div className="py-12">
      <EmptyState
        icon={FiShieldOff}
        title="Not authorized"
        description="You do not have permission to view this page."
        action={
          <div className="flex flex-wrap justify-center gap-3">
            {canGoHome && (
              <Button onClick={() => navigate(getHomeRoute(user.role), { replace: true })}>
                Go to dashboard
              </Button>
            )}
            <Button variant="ghost" onClick={logout}>
              Log out
            </Button>
          </div>
        }
      />
    </div>
  )
}
