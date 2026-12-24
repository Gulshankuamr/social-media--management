import { Navigate, Outlet, Route, Routes } from 'react-router'
import { useAuth } from '@/auth/useAuth'
import { ROUTES as R } from '@/constants'
import AuthLayout from '@/layouts/AuthLayout'
import DashboardLayout from '@/layouts/DashboardLayout'
import Login from '@/auth/pages/Login'
import Dashboard from '@/modules/Dashboard/pages/Dashboard'
import AccountList from '@/modules/SocialAccounts/pages/AccountList'
import PostList from '@/modules/Posts/pages/PostList'
import PostEditor from '@/modules/Posts/pages/PostEditor'
import Calendar from '@/modules/Calendar/pages/Calendar'
import LogList from '@/modules/Logs/pages/LogList'
import UiKit from '@/modules/UiKit/pages/UiKit'
import MediaLibrary from '@/modules/Media/pages/MediaLibrary'
import PublishStatus from '@/modules/Status/pages/PublishStatus'
import UserList from '@/modules/Users/pages/UserList'
const Protected = () => (useAuth().user ? <Outlet /> : <Navigate to={R.LOGIN} replace />)
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}><Route path={R.LOGIN} element={<Login />} /></Route>
      <Route element={<Protected />}><Route element={<DashboardLayout />}>
        <Route path={R.HOME} element={<Dashboard />} />
        <Route path={R.ACCOUNTS} element={<AccountList />} />
        <Route path={R.POSTS} element={<PostList />} />
        <Route path={R.NEW_POST} element={<PostEditor />} />
        <Route path="/posts/edit/:id" element={<PostEditor />} />
        <Route path={R.CALENDAR} element={<Calendar />} />
        <Route path="/ui-kit" element={<UiKit />} />
        <Route path="/media" element={<MediaLibrary />} />
        <Route path="/status" element={<PublishStatus />} />
        <Route path="/users" element={<UserList />} />
        <Route path={R.LOGS} element={<LogList />} />
      </Route></Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
