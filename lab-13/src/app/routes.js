import { lazy } from 'react'
import { guestOnly } from './authMiddleware.js'
import RootLayout from './RootLayout.jsx'
import ProtectedLayout from './ProtectedLayout.jsx'
import MoviesPage from '../routes/movies/MoviesPage.jsx'
import MoviePage from '../routes/movie/MoviePage.jsx'
import SchedulePage from '../routes/schedule/SchedulePage.jsx'
import LoginPage from '../routes/login/LoginPage.jsx'
import NotFoundPage from '../shared/components/NotFoundPage.jsx'
import AccountLayout from '../routes/account/AccountLayout.jsx'
import ProfilePage from '../routes/account/ProfilePage.jsx'
import HydrateFallback from '../shared/components/HydrateFallback.jsx'

// Динамічний імпорт захищених сторінок через React.lazy.
// Вони почнуть качатися браузером ЛИШЕ коли ProtectedLayout відрендерить <Outlet />!
const BookingPage = lazy(() => import('../routes/booking/BookingPage.jsx'))
const TicketsPage = lazy(() => import('../routes/account/TicketsPage.jsx'))

export const routes = [
  {
    path: '/',
    Component: RootLayout,
    HydrateFallback: HydrateFallback,
    children: [
      { index: true, Component: MoviesPage },
      {
        path: 'movies',
        children: [{ path: ':movieId', Component: MoviePage }],
      },
      { path: 'schedule', Component: SchedulePage },
      { path: 'login', middleware: [guestOnly], Component: LoginPage },

      // Усі захищені сторінки під одним спільним захисником:
      {
        Component: ProtectedLayout,
        children: [
          {
            path: 'booking/:sessionId',
            Component: BookingPage,
          },
          {
            path: 'account',
            Component: AccountLayout,
            children: [
              { index: true, Component: ProfilePage },
              {
                path: 'tickets',
                Component: TicketsPage,
              },
            ],
          },
        ],
      },
      { path: '*', Component: NotFoundPage },
    ],
  },
]
