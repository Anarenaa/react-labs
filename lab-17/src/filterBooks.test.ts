import { describe, expect, it } from 'vitest'
import { filterBooks } from './filterBooks'
import type { Book } from './types'

const books: Book[] = [
  {
    id: '1',
    title: 'Тіні забутих предків',
    author: 'Михайло Коцюбинський',
    year: 1911,
    genre: 'novel',
  },
  {
    id: '2',
    title: 'Місто',
    author: 'Валер’ян Підмогильний',
    year: 1928,
    genre: 'novel',
  },
  {
    id: '3',
    title: 'Тіні старого лісу',
    author: 'Олена Пчілка',
    year: 1905,
    genre: 'fantasy',
  },
  {
    id: '4',
    title: 'Коротка історія часу',
    author: 'Стівен Гокінг',
    year: 1988,
    genre: 'science',
  },
]

const titles = (list: Book[]) => list.map((book) => book.title)

describe('filterBooks', () => {
  it('знаходить книжку за частиною назви', () => {
    const result = filterBooks(books, 'забутих', 'all')

    expect(titles(result)).toEqual(['Тіні забутих предків'])
  })

  it('знаходить книжку за частиною імені автора', () => {
    const result = filterBooks(books, 'Гокінг', 'all')

    expect(titles(result)).toEqual(['Коротка історія часу'])
  })

  it('шукає без урахування регістру', () => {
    expect(titles(filterBooks(books, 'ЗАБУТИХ', 'all'))).toEqual([
      'Тіні забутих предків',
    ])
    expect(titles(filterBooks(books, 'гокінг', 'all'))).toEqual([
      'Коротка історія часу',
    ])
  })

  it('залишає лише книжки обраного жанру', () => {
    const result = filterBooks(books, '', 'novel')

    expect(titles(result)).toEqual(['Тіні забутих предків', 'Місто'])
  })

  it('поєднує пошук і жанр разом', () => {
    const result = filterBooks(books, 'Тіні', 'novel')

    expect(titles(result)).toEqual(['Тіні забутих предків'])
  })

  it('повертає всі книжки для порожнього пошуку й жанру all', () => {
    const result = filterBooks(books, '', 'all')

    expect(titles(result)).toEqual([
      'Тіні забутих предків',
      'Місто',
      'Тіні старого лісу',
      'Коротка історія часу',
    ])
  })
})
