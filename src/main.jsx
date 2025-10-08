import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Apps from './pages/Apps'
import Installation from './pages/Installation'
import AppDetails from './pages/AppDetails'
import ErrorPage from './pages/ErrorPage'
import Loader from './components/Loader'
import { Toaster } from 'react-hot-toast'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: '/',
        element: (
          <Suspense fallback={<Loader text="Loading Home..." />}>
            <Home />
          </Suspense>
        ),
      },
      {
        path: '/apps',
        element: (
          <Suspense fallback={<Loader text="Loading Apps..." />}>
            <Apps />
          </Suspense>
        ),
      },
      {
        path: '/installation',
        element: (
          <Suspense fallback={<Loader text="Loading Installation..." />}>
            <Installation />
          </Suspense>
        ),
      },
      {
        path: '/apps/:id',
        element: (
          <Suspense fallback={<Loader text="Loading App Details..." />}>
            <AppDetails />
          </Suspense>
        ),
      },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
    <Toaster 
      position="top-right"
      toastOptions={{
        duration: 3000,
        style: {
          background: '#363636',
          color: '#fff',
        },
        success: {
          style: {
            background: '#10b981',
          },
        },
        error: {
          style: {
            background: '#ef4444',
          },
        },
      }}
    />
  </StrictMode>,
)
