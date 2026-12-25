import { lazy, Suspense } from 'react'
import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router'
import { useAuth } from '@/auth/useAuth'
import { ROUTES as R } from '@/constants'
import { hasRoleAccess } from '@/constants/roleAccess'
import AuthLayout from '@/layouts/AuthLayout'
import DashboardLayout from '@/layouts/DashboardLayout'
import { Loader } from '@/shared/ui'

const Login = lazy(() => import('@/auth/pages/Login'))
const NotAuthorized = lazy(() => import('@/auth/pages/NotAuthorized'))
const Dashboard = lazy(() => import('@/modules/Dashboard/pages/Dashboard'))
const AccountList = lazy(() => import('@/modules/SocialAccounts/pages/AccountList'))
const PostList = lazy(() => import('@/modules/Posts/pages/PostList'))
const PostEditor = lazy(() => import('@/modules/Posts/pages/PostEditor'))
const Calendar = lazy(() => import('@/modules/Calendar/pages/Calendar'))
const LogList = lazy(() => import('@/modules/Logs/pages/LogList'))
const MediaLibrary = lazy(() => import('@/modules/Media/pages/MediaLibrary'))
const PublishStatus = lazy(() => import('@/modules/Status/pages/PublishStatus'))
const UserList = lazy(() => import('@/modules/Users/pages/UserList'))
const Profile = lazy(() => import('@/modules/Profile/pages/Profile'))
const Approvals = lazy(() => import('@/modules/Approvals/pages/Approvals'))
const UiKit = lazy(() => import('@/modules/UiKit/pages/UiKit'))

const PageLoader = () => (
  <div className="card flex justify-center py-10">
    <Loader label="Loading page..." />
  </div>
)

const wrap = (element) => <Suspense fallback={<PageLoader />}>{element}</Suspense>
const Protected = () => (useAuth().user ? <Outlet /> : <Navigate to={R.LOGIN} replace />)

function RoleGuard({ children }) {
  const { user } = useAuth()
  const { pathname } = useLocation()
  if (!hasRoleAccess(user?.role, pathname)) return wrap(<NotAuthorized />)
  return wrap(children)
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path={R.LOGIN} element={wrap(<Login />)} />
      </Route>
      <Route element={<Protected />}>
        <Route element={<DashboardLayout />}>
          <Route path={R.HOME} element={<RoleGuard><Dashboard /></RoleGuard>} />
          <Route path="/profile" element={<RoleGuard><Profile /></RoleGuard>} />
          <Route path="/approvals" element={<RoleGuard><Approvals /></RoleGuard>} />
          <Route path={R.ACCOUNTS} element={<RoleGuard><AccountList /></RoleGuard>} />
          <Route path={R.POSTS} element={<RoleGuard><PostList /></RoleGuard>} />
          <Route path={R.NEW_POST} element={<RoleGuard><PostEditor /></RoleGuard>} />
          <Route path="/posts/edit/:id" element={<RoleGuard><PostEditor /></RoleGuard>} />
          <Route path={R.CALENDAR} element={<RoleGuard><Calendar /></RoleGuard>} />
          <Route path="/ui-kit" element={<RoleGuard><UiKit /></RoleGuard>} />
          <Route path="/media" element={<RoleGuard><MediaLibrary /></RoleGuard>} />
          <Route path="/status" element={<RoleGuard><PublishStatus /></RoleGuard>} />
          <Route path="/users" element={<RoleGuard><UserList /></RoleGuard>} />
          <Route path={R.LOGS} element={<RoleGuard><LogList /></RoleGuard>} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
