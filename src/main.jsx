import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Apps from './pages/Apps'
import Installation from './pages/Installation'
import AppDetails from './pages/AppDetails'
import ErrorPage from './pages/ErrorPage'
import PageWrapper from './components/PageWrapper'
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
          <PageWrapper text="Loading Home...">
            <Home />
          </PageWrapper>
        ),
      },
      {
        path: '/apps',
        element: (
          <PageWrapper text="Loading Apps...">
            <Apps />
          </PageWrapper>
        ),
      },
      {
        path: '/installation',
        element: (
          <PageWrapper text="Loading Installation...">
            <Installation />
          </PageWrapper>
        ),
      },
      {
        path: '/apps/:id',
        element: (
          <PageWrapper text="Loading App Details...">
            <AppDetails />
          </PageWrapper>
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
