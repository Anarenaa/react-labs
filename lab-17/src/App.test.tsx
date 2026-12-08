import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { expectNoAxeViolations } from '../tests/axe'
import { server } from '../tests/server'
import { App } from './App'

describe('App', () => {
  it('показує стан завантаження, а після нього — дванадцять книжок', async () => {
    render(<App />)

    expect(screen.getByText('Завантажуємо книжки…')).toBeInTheDocument()
    expect(await screen.findAllByRole('article')).toHaveLength(12)
    expect(screen.queryByText('Завантажуємо книжки…')).not.toBeInTheDocument()
  })

  it('пошук залишає в списку лише книжки, які йому відповідають', async () => {
    const user = userEvent.setup()
    render(<App />)

    await screen.findAllByRole('article')
    await user.type(screen.getByRole('searchbox'), 'Космос')

    expect(screen.getAllByRole('article')).toHaveLength(1)
    expect(screen.getByRole('article', { name: 'Космос' })).toBeInTheDocument()
  })

  it('обраний жанр залишає в списку лише книжки цього жанру', async () => {
    const user = userEvent.setup()
    render(<App />)

    await screen.findAllByRole('article')
    await user.selectOptions(screen.getByLabelText('Жанр'), 'Наука')

    expect(screen.getAllByRole('article')).toHaveLength(3)
    expect(
      screen.getByRole('article', { name: 'Коротка історія часу' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('article', { name: 'Егоїстичний ген' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('article', { name: 'Космос' })).toBeInTheDocument()
  })

  it('натискання «В обране» змінює кількість обраних книжок у шапці', async () => {
    const user = userEvent.setup()
    render(<App />)

    const card = await screen.findByRole('article', { name: 'Космос' })
    const header = screen.getByRole('banner')

    expect(within(header).getByText('Обране: 0')).toBeInTheDocument()

    await user.click(within(card).getByRole('button', { name: 'В обране' }))
    expect(within(header).getByText('Обране: 1')).toBeInTheDocument()
    expect(
      within(card).getByRole('button', { name: 'В обране', pressed: true }),
    ).toBeInTheDocument()

    await user.click(within(card).getByRole('button', { name: 'В обране' }))
    expect(within(header).getByText('Обране: 0')).toBeInTheDocument()
  })

  it('показує помилку сервера і завантажує книжки знову після «Спробувати ще»', async () => {
    server.use(
      http.get('/api/books', () => new HttpResponse(null, { status: 500 }), {
        once: true,
      }),
    )
    const user = userEvent.setup()
    render(<App />)

    expect(await screen.findByRole('alert')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Спробувати ще' }))
    expect(await screen.findAllByRole('article')).toHaveLength(12)
  })

  it('не має порушень доступності після завантаження книжок', async () => {
    const { container } = render(<App />)

    await screen.findAllByRole('article')

    await expectNoAxeViolations(container)
  })
})
