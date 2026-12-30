import BookCard from './BookCard'
import { BookOpen } from 'lucide-react'

export default function BookGrid({ books = [], loading = false }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
          >
            <div className="h-72 animate-pulse bg-slate-200" />

            <div className="space-y-4 p-5">
              <div className="h-3 w-1/3 animate-pulse rounded bg-slate-200" />
              <div className="h-4 w-4/5 animate-pulse rounded bg-slate-200" />
              <div className="h-4 w-2/3 animate-pulse rounded bg-slate-200" />
              <div className="h-8 w-full animate-pulse rounded bg-slate-100" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (!books.length) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-white py-20 text-center">
        <BookOpen
          size={45}
          className="mx-auto text-slate-300"
        />

        <h3 className="mt-5 text-xl font-bold text-slate-900">
          No books found
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          Try another search term.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {books.map((book, index) => (
        <BookCard
          key={book.url || index}
          book={book}
          index={index}
        />
      ))}
    </div>
  )
}
