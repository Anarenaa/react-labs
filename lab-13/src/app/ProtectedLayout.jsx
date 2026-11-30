import { createElement, Suspense } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router'
import { getUser } from '../shared/auth/session.js'
import HydrateFallback from '../shared/components/HydrateFallback.jsx'

/**
 * Справжній архітектурний захист захищених сторінок.
 * Якщо користувач не увійшов — клієнтський перехід на /login.
 * Дочірні компоненти та їхні динамічні імпорти (React.lazy)
 * НАВІТЬ НЕ ПОЧИНАЮТЬ завантажуватися через мережу!
 */
export default function ProtectedLayout() {
  const user = getUser()
  const location = useLocation()

  if (!user) {
    const redirectTo = location.pathname + location.search
    const params = new URLSearchParams({ redirectTo })
    return createElement(Navigate, {
      to: `/login?${params.toString()}`,
      replace: true,
    })
  }

  return createElement(
    Suspense,
    { fallback: createElement(HydrateFallback) },
    createElement(Outlet),
  )
}
