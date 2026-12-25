import {
  FiHome, FiEdit3, FiCalendar, FiShare2, FiList, FiGrid,
  FiImage, FiActivity, FiUsers, FiUserCheck,
} from 'react-icons/fi'

export const menu = [
  { title: 'Dashboard', path: '/', icon: FiHome },
  { title: 'Social Accounts', path: '/accounts', icon: FiShare2 },
  { title: 'Posts', path: '/posts', icon: FiEdit3, children: [['All posts', '/posts'], ['Create post', '/posts/create']] },
  { title: 'Media', path: '/media', icon: FiImage },
  { title: 'Calendar', path: '/calendar', icon: FiCalendar },
  { title: 'Publishing Status', path: '/status', icon: FiActivity },
  { title: 'Logs', path: '/logs', icon: FiList },
  { title: 'Approvals', path: '/approvals', icon: FiUserCheck },
  { title: 'Users & Roles', path: '/users', icon: FiUsers },
  { title: 'UI Kit', path: '/ui-kit', icon: FiGrid },
]
