import { lazy } from 'react'
import { createBrowserRouter } from 'react-router'
import App from './App.jsx'
import Home from './pages/Home.jsx'

const page = (load) => {
  const Page = lazy(load)
  return <Page />
}

export const routes = [
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: page(() => import('./pages/About.jsx')) },
      { path: 'services', element: page(() => import('./pages/Services.jsx')) },
      { path: 'services/:slug', element: page(() => import('./pages/ServiceDetail.jsx')) },
      { path: 'projects', element: page(() => import('./pages/Projects.jsx')) },
      { path: 'projects/:slug', element: page(() => import('./pages/ProjectDetail.jsx')) },
      { path: 'contact', element: page(() => import('./pages/Contact.jsx')) },
      { path: '*', element: page(() => import('./pages/NotFound.jsx')) },
    ],
  },
]

export const router = createBrowserRouter(routes)
