export default function BookCard({ book }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="flex h-52 items-center justify-center rounded-xl bg-orange-50">
        <div className="flex h-36 w-24 items-center justify-center rounded-r-lg bg-slate-800 px-3 text-center shadow-xl transition group-hover:rotate-2">
          <span className="text-sm font-bold leading-snug text-white">
            {book.title}
          </span>
        </div>
      </div>

      <div className="pt-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-orange-500">
            Book collection
          </span>

          <span className="text-sm font-bold text-amber-500">
            ★ {book.rating}/5
          </span>
        </div>

        <h3 className="line-clamp-2 min-h-12 font-bold text-slate-900">
          {book.title}
        </h3>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-xl font-black text-slate-900">
            £{Number(book.price).toFixed(2)}
          </span>

          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
            book.availability
              ? 'bg-green-100 text-green-700'
              : 'bg-red-100 text-red-700'
          }`}>
            {book.availability ? 'In stock' : 'Out of stock'}
          </span>
        </div>

        <a
          href={book.url}
          target="_blank"
          rel="noreferrer"
          className="mt-5 block rounded-xl border border-slate-200 py-3 text-center text-sm font-bold text-slate-700 transition hover:border-orange-500 hover:bg-orange-500 hover:text-white"
        >
          View Book →
        </a>
      </div>
    </article>
  )
}
