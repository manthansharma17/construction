import { Suspense } from 'react'
import { Outlet } from 'react-router'

export default function App() {
  return (
    <main id="main">
      <Suspense fallback={<div className="min-h-svh" />}>
        <Outlet />
      </Suspense>
    </main>
  )
}
