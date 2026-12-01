import { useEffect, useState } from 'react'
import { useClient } from './client.js'

// Хуки даних вкладок fetch і Axios: запит в ефекті, стан — у компоненті. Що
// повертає кожен хук, описано в useApi.js.
function useRequest(path) {
  const client = useClient()
  const [result, setResult] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller

    client.get(path, { signal }).then(
      (data) => {
        if (!signal.aborted) setResult({ path, data, error: null })
      },
      (error) => {
        if (!signal.aborted) setResult({ path, data: undefined, error })
      },
    )

    return () => {
      controller.abort()
    }
  }, [client, path, attempt])

  const current = result?.path === path ? result : null
  return {
    data: current?.data,
    isPending: current === null,
    isError: Boolean(current?.error),
    error: current?.error ?? null,
    refetch: () => setAttempt((count) => count + 1),
  }
}

export function useMovies() {
  return useRequest('/movies')
}

export function useMovie(movieId) {
  return useRequest(`/movies/${movieId}`)
}

export function useMovieSessions(movieId) {
  return useRequest(`/sessions?movieId=${movieId}`)
}

export function useDaySessions(day) {
  return useRequest(`/sessions?day=${day}`)
}

export function useTickets() {
  return useRequest('/tickets')
}

export function useBooking(sessionId) {
  const client = useClient()
  const session = useRequest(`/sessions/${sessionId}`)
  const [sending, setSending] = useState({ isPending: false, error: null })

  function mutate(seats, { onSuccess, onError } = {}) {
    setSending({ isPending: true, error: null })
    client.post('/bookings', { sessionId, seats }).then(
      (data) => {
        setSending({ isPending: false, error: null })
        onSuccess?.(data)
      },
      (error) => {
        setSending({ isPending: false, error })
        if (error.status === 409) session.refetch()
        onError?.(error)
      },
    )
  }

  return {
    session,
    book: {
      mutate,
      isPending: sending.isPending,
      isError: sending.error !== null,
      error: sending.error,
    },
  }
}
