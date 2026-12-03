import { lazy } from 'react'
import { createBrowserRouter } from 'react-router'
import App from './App.jsx'

const Home = lazy(() => import('./pages/Home.jsx'))

export const routes = [
  {
    path: '/',
    element: <App />,
    children: [{ index: true, element: <Home /> }],
  },
]

export const router = createBrowserRouter(routes)
