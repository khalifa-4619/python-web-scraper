import { useEffect, useState } from 'react'
import { Toaster, toast } from 'sonner'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BookGrid from './components/BookGrid'

const API_URL = 'http://127.0.0.1:8000'

export default function App() {
  const [books, setBooks] = useState([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [searching, setSearching] = useState(false)

  async function fetchBooks(search = '') {
    try {
      setLoading(true)

      const endpoint = search
        ? `${API_URL}/books/search?q=${encodeURIComponent(search)}`
        : `${API_URL}/books`

      const response = await fetch(endpoint)

      if (!response.ok) {
        throw new Error('Unable to retrieve books')
      }

      const data = await response.json()

      setBooks(data.books || [])
    } catch (error) {
      toast.error(error.message || 'Something went wrong')
      setBooks([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBooks()
  }, [])

  async function handleSearch(event) {
    event.preventDefault()

    const searchTerm = query.trim()

    if (!searchTerm) {
      toast.warning('Enter a book title to search')
      return
    }

    setSearching(true)
    await fetchBooks(searchTerm)
    setSearching(false)
  }

  function clearSearch() {
    setQuery('')
    fetchBooks()
    toast.success('Showing all books')
  }

  return (
    <div className="min-h-screen bg-[#faf9f6]">
      <Toaster position="top-right" richColors />

      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <Navbar />

        <main>
          <Hero />

          <section id="catalogue" className="py-20">
            <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <span className="text-sm font-bold uppercase tracking-widest text-orange-500">
                  Find your next favourite
                </span>

                <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
                  Explore our collection
                </h2>

                <p className="mt-3 text-slate-500">
                  Discover books worth spending time with.
                </p>
              </div>

              <form onSubmit={handleSearch} className="flex w-full max-w-md gap-2">
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search by book title..."
                  className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-5 py-4 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />

                <button
                  disabled={searching}
                  className="rounded-xl bg-orange-500 px-6 font-bold text-white transition hover:bg-orange-600 disabled:opacity-60"
                >
                  {searching ? '...' : 'Search'}
                </button>
              </form>
            </div>

            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-slate-500">
                {loading ? 'Loading collection...' : `${books.length} books found`}
              </p>

              {query && (
                <button
                  onClick={clearSearch}
                  className="text-sm font-semibold text-orange-600 hover:underline"
                >
                  Clear search
                </button>
              )}
            </div>

            <BookGrid books={books} loading={loading} />
          </section>

          <section id="about" className="mb-16 rounded-3xl bg-orange-50 px-8 py-12 text-center">
            <h2 className="text-2xl font-black text-slate-900">
              Every book opens a new world.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-600">
              BookNest makes discovering books simple. Search, explore and
              find something worth reading.
            </p>
          </section>
        </main>

        <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500">
          © 2026 BookNest. Built by IndispensableGee.
        </footer>
      </div>
    </div>
  )
}
