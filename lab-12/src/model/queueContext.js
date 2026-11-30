import { createContext, use } from 'react'
import { useStore } from 'zustand'
import { useShallow } from 'zustand/react/shallow'

/** Сховище Zustand з найближчого провайдера. */
export const QueueContext = createContext(null)
QueueContext.displayName = 'QueueContext'

/** dispatch ред'юсера черги з найближчого провайдера (для сумісності експорту). */
export const QueueDispatchContext = createContext(null)
QueueDispatchContext.displayName = 'QueueDispatchContext'

/** { queue, canUndo, canRedo } з найближчого QueueProvider. */
export function useQueue() {
  const store = use(QueueContext)
  if (store === null) {
    throw new Error('useQueue must be used within a QueueProvider')
  }
  return useStore(
    store,
    useShallow((state) => ({
      queue: state.history.present,
      canUndo: state.history.past.length > 0,
      canRedo: state.history.future.length > 0,
    })),
  )
}

/** dispatch ред'юсера черги з найближчого QueueProvider. */
export function useQueueDispatch() {
  const store = use(QueueContext)
  if (store === null) {
    throw new Error('useQueueDispatch must be used within a QueueProvider')
  }
  return useStore(store, (state) => state.dispatch)
}
