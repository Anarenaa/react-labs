import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import type { Book } from '../types'
import { BookCard } from './BookCard'

const book: Book = {
  id: 'book-1',
  title: 'Тіні забутих предків',
  author: 'Михайло Коцюбинський',
  year: 1911,
  genre: 'novel',
}

describe('BookCard', () => {
  it('показує назву книжки як заголовок', () => {
    render(
      <BookCard book={book} isFavorite={false} onToggleFavorite={vi.fn()} />,
    )

    expect(
      screen.getByRole('heading', { name: book.title }),
    ).toBeInTheDocument()
  })

  it('показує на картці автора і рік видання', () => {
    render(
      <BookCard book={book} isFavorite={false} onToggleFavorite={vi.fn()} />,
    )

    expect(screen.getByText(book.author, { exact: false })).toBeInTheDocument()
    expect(
      screen.getByText(String(book.year), { exact: false }),
    ).toBeInTheDocument()
  })

  it('позначає кнопку «В обране» натиснутою для isFavorite=true і не натиснутою для false', () => {
    const onToggleFavorite = vi.fn()
    const { rerender } = render(
      <BookCard
        book={book}
        isFavorite={false}
        onToggleFavorite={onToggleFavorite}
      />,
    )

    expect(
      screen.getByRole('button', { name: 'В обране', pressed: false }),
    ).toBeInTheDocument()

    rerender(
      <BookCard
        book={book}
        isFavorite={true}
        onToggleFavorite={onToggleFavorite}
      />,
    )

    expect(
      screen.getByRole('button', { name: 'В обране', pressed: true }),
    ).toBeInTheDocument()
  })

  it('викликає onToggleFavorite з id книжки при натисканні кнопки', async () => {
    const user = userEvent.setup()
    const onToggleFavorite = vi.fn()
    render(
      <BookCard
        book={book}
        isFavorite={false}
        onToggleFavorite={onToggleFavorite}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'В обране' }))

    expect(onToggleFavorite).toHaveBeenCalledTimes(1)
    expect(onToggleFavorite).toHaveBeenCalledWith(book.id)
  })
})
