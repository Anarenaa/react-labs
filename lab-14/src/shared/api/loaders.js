import { chosenDay } from '../../routes/schedule/days.js'
import { fetchClient } from './fetchClient.js'
import { getTab } from './tabs.js'

// loader-и й action вкладки React Router (§4.9). loader маршруту роутер
// викликає перед тим, як показати сторінку, а action — коли сторінка
// надсилає дані (fetcher.submit). Обидва отримують { params, request }:
// params — параметри з адреси сторінки, request — запит роутера з адресою
// (request.url), сигналом скасування (request.signal) і, для action, тілом
// (request.json()).

// Обгортка loader-а для маршруту: loader працює лише у вкладці React
// Router. В інших вкладках сторінки завантажують дані самі, тож обгорнутий
// loader повертає null і запитів не надсилає. Коли обирають вкладку React
// Router, панель вкладок (ApiTabs.jsx) запускає loader-и відкритої сторінки
// знову. У routes.js маршрут отримує loader так:
//
//   { path: '…', loader: inLoaderTab(назваLoader), Component: … }
export function inLoaderTab(loader) {
  return (args) => (getTab() === 'loader' ? loader(args) : null)
}

// Результат одного запиту: { data } з даними сервера, якщо запит вдався,
// або { error } з його помилкою. Сторінки самі показують помилку кожних
// даних («Фільм не знайдено», «Спробувати ще»), тож loader не кидає помилки
// запиту, а повертає об'єкт, у якому кожні дані — результат settle(…) з
// промісом запиту.
export function settle(promise) {
  return promise.then(
    (data) => ({ data }),
    (error) => ({ error }),
  )
}

export async function moviesLoader({ request }) {
  const movies = await settle(
    fetchClient.get('/movies', { signal: request.signal }),
  )
  return { movies }
}

export async function movieLoader({ params, request }) {
  const { signal } = request
  const [movie, sessions] = await Promise.all([
    settle(fetchClient.get(`/movies/${params.movieId}`, { signal })),
    settle(fetchClient.get(`/sessions?movieId=${params.movieId}`, { signal })),
  ])
  return { movie, sessions }
}

export async function scheduleLoader({ request }) {
  const day = chosenDay(new URL(request.url).searchParams)
  const sessions = await settle(
    fetchClient.get(`/sessions?day=${day}`, { signal: request.signal }),
  )
  return { sessions }
}

export async function ticketsLoader({ request }) {
  const tickets = await settle(
    fetchClient.get('/tickets', { signal: request.signal }),
  )
  return { tickets }
}

export async function bookingLoader({ params, request }) {
  const session = await settle(
    fetchClient.get(`/sessions/${params.sessionId}`, {
      signal: request.signal,
    }),
  )
  return { session }
}

export async function bookingAction({ params, request }) {
  const { seats } = await request.json()
  return settle(
    fetchClient.post(
      '/bookings',
      { sessionId: params.sessionId, seats },
      { signal: request.signal },
    ),
  )
}
