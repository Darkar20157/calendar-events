import { createBrowserRouter } from 'react-router'
import HomePage from '@/pages/public/HomePage'
import NotFoundPage from '@/pages/public/NotFoundPage'

export const router = createBrowserRouter([
  { path: '/', element: <HomePage /> },
  {
    path: '/admin',
    lazy: async () => ({ Component: (await import('@/pages/admin/AdminLayout')).default }),
    children: [
      { index: true, lazy: async () => ({ Component: (await import('@/pages/admin/DashboardPage')).default }) },
      { path: 'tipos', lazy: async () => ({ Component: (await import('@/pages/admin/CategoriesPage')).default }) },
    ],
    hydrateFallbackElement: <p className="p-8 text-center">Cargando…</p>,
  },
  { path: '*', element: <NotFoundPage /> },
])
