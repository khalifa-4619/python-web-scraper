import BookCard from './BookCard'

export default function BookGrid({ books, loading }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="h-80 animate-pulse rounded-2xl bg-slate-200" />
        ))}
      </div>
    )
  }

  if (!books.length) {
    return (
      <div className="rounded-2xl bg-white py-20 text-center">
        <p className="text-4xl">📚</p>
        <h3 className="mt-4 text-xl font-bold text-slate-900">No books found</h3>
        <p className="mt-2 text-slate-500">Try another search term.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {books.map((book, index) => (
        <BookCard key={book.url || index} book={book} />
      ))}
    </div>
  )
}
