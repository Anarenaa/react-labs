/**
 * Контексти черги замовлень і хуки, які їх читають.
 *
 * §4.4. Створіть і експортуйте тут два контексти, кожен через
 * createContext(null):
 *   QueueContext          значення — { queue, canUndo, canRedo }: стан
 *                         черги (present з історії) і чи є що скасувати
 *                         й повторити;
 *   QueueDispatchContext  значення — dispatch ред'юсера черги.
 *
 * §4.5. Хуки для компонентів. Кожен читає свій контекст, а якщо компонент
 * рендериться не всередині <QueueProvider>, кидає помилку, у тексті якої
 * названо QueueProvider.
 *
 * Перевірки хуків і провайдера — у tests/queueContext.test.jsx і
 * tests/QueueProvider.test.jsx.
 */

import { createContext, use } from 'react'

/** { queue, canUndo, canRedo } з найближчого провайдера. */
export const QueueContext = createContext(null)
QueueContext.displayName = 'QueueContext'

/** dispatch ред'юсера черги з найближчого провайдера. */
export const QueueDispatchContext = createContext(null)
QueueDispatchContext.displayName = 'QueueDispatchContext'

/** { queue, canUndo, canRedo } з найближчого QueueProvider. */
export function useQueue() {
  const queue = use(QueueContext)
  if (queue === null) {
    throw new Error('useQueue must be used within a QueueProvider')
  }
  return queue
}

/** dispatch ред'юсера черги з найближчого QueueProvider. */
export function useQueueDispatch() {
  const dispatch = use(QueueDispatchContext)
  if (dispatch === null) {
    throw new Error('useQueueDispatch must be used within a QueueProvider')
  }
  return dispatch
}
