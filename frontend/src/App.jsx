import { useCallback, useEffect, useState } from 'react'
import { Toaster, toast } from 'sonner'
import {
  ArrowRight,
  BookOpen,
  Database,
  Search,
  Sparkles,
  Code2,
  Globe,
  ShieldCheck,
  Zap,
  Layers,
} from 'lucide-react'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BookGrid from './components/BookGrid'
import FeaturedBooks from './components/FeaturedBooks'

const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

const technologies = [
  {
    name: 'Python',
    description: 'Core programming language powering the scraping engine.',
    icon: Code2,
  },
  {
    name: 'FastAPI',
    description: 'High-performance backend API for retrieving book data.',
    icon: Zap,
  },
  {
    name: 'BeautifulSoup',
    description: 'Extracts meaningful information from website HTML.',
    icon: Globe,
  },
  {
    name: 'SQLAlchemy',
    description: 'Handles database operations and data persistence.',
    icon: Database,
  },
  {
    name: 'SQLite',
    description: 'Stores collected book information locally.',
    icon: Layers,
  },
  {
    name: 'React',
    description: 'Powers the interactive and responsive frontend.',
    icon: Sparkles,
  },
]

const processSteps = [
  {
    number: '01',
    title: 'Discover',
    description:
      'Explore the book collection and identify information worth collecting.',
    icon: Search,
  },
  {
    number: '02',
    title: 'Extract',
    description:
      'Python and BeautifulSoup retrieve structured information from the source website.',
    icon: Code2,
  },
  {
    number: '03',
    title: 'Explore',
    description:
      'Processed information is stored and presented through an intuitive interface.',
    icon: BookOpen,
  },
]

export default function App() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeQuery, setActiveQuery] = useState('')

  const fetchBooks = useCallback(async (query = '') => {
    setLoading(true)

    try {
      const endpoint = query.trim()
        ? `${API_URL}/books/search?q=${encodeURIComponent(query.trim())}`
        : `${API_URL}/books`

      const response = await fetch(endpoint)

      if (!response.ok) {
        throw new Error('Unable to retrieve books.')
      }

      const data = await response.json()

      setBooks(data.books || [])
    } catch (error) {
      console.error('Book retrieval error:', error)
      toast.error('Unable to load books. Please check your connection.')
      setBooks([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchBooks()
  }, [fetchBooks])

  function handleSearch(event) {
    event.preventDefault()

    const query = searchQuery.trim()

    if (!query) {
      toast.warning('Enter a book title to search.')
      return
    }

    setActiveQuery(query)
    fetchBooks(query)
  }

  function clearSearch() {
    setSearchQuery('')
    setActiveQuery('')
    fetchBooks()
  }

  return (
    <div className="min-h-screen overflow-hidden bg-[#faf9f6] text-slate-900">
      <Toaster position="top-right" richColors />

      <Navbar />

      <main className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* Hero */}
        <Hero />

        {/* Featured Books */}
        {!activeQuery && !loading && books.length > 0 && (
          <FeaturedBooks books={books} />
        )}

        {/* Catalogue */}
        <section
          id="catalogue"
          className="scroll-mt-24 py-16 md:py-20"
        >
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
                The Book Collection
              </span>

              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
                Explore Our Books
              </h2>

              <p className="mt-3 max-w-xl leading-relaxed text-slate-500">
                Find something interesting, discover new perspectives,
                and explore stories worth reading.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white px-5 py-3 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Collection
              </p>
              <p className="mt-1 text-xl font-black text-slate-900">
                {loading ? '...' : `${books.length} Books`}
              </p>
            </div>
          </div>

          {/* Search */}
          <form
            onSubmit={handleSearch}
            className="mb-10 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:flex-row"
          >
            <div className="flex flex-1 items-center gap-3 px-3">
              <Search className="shrink-0 text-slate-400" size={21} />

              <input
                type="text"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search for a book by title..."
                className="w-full bg-transparent py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-slate-900 px-7 py-3 text-sm font-bold text-white transition hover:bg-orange-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Search Books
            </button>

            {activeQuery && (
              <button
                type="button"
                onClick={clearSearch}
                className="rounded-xl bg-orange-50 px-6 py-3 text-sm font-bold text-orange-600 transition hover:bg-orange-100"
              >
                Clear
              </button>
            )}
          </form>

          {activeQuery && (
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-slate-500">
                Search results for{' '}
                <span className="font-bold text-slate-900">
                  "{activeQuery}"
                </span>
              </p>

              <button
                onClick={clearSearch}
                className="text-sm font-bold text-orange-600 hover:text-orange-700"
              >
                View all books
              </button>
            </div>
          )}

          {/* Book Grid */}
          {loading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                <div
                  key={item}
                  className="h-[390px] animate-pulse rounded-2xl border border-slate-200 bg-white"
                >
                  <div className="h-64 rounded-t-2xl bg-slate-200" />
                  <div className="space-y-3 p-5">
                    <div className="h-4 w-4/5 rounded bg-slate-200" />
                    <div className="h-4 w-2/5 rounded bg-slate-200" />
                  </div>
                </div>
              ))}
            </div>
          ) : books.length > 0 ? (
            <BookGrid books={books} />
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <BookOpen
                size={42}
                className="mx-auto text-slate-300"
              />

              <h3 className="mt-5 text-xl font-bold text-slate-900">
                No books found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Try another search term or explore the full collection.
              </p>

              <button
                onClick={clearSearch}
                className="mt-6 rounded-full bg-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
              >
                Explore all books
              </button>
            </div>
          )}
        </section>

        {/* About Section */}
        <section
          id="about"
          className="scroll-mt-24 overflow-hidden rounded-[2rem] bg-slate-900 text-white"
        >
          {/* Introduction */}
          <div className="relative px-7 py-16 md:px-16 md:py-24">
            <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-orange-500/10 blur-3xl" />

            <div className="relative z-10 grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-400/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-orange-300">
                  <Sparkles size={14} />
                  About BookNest
                </span>

                <h2 className="mt-7 text-4xl font-black leading-tight tracking-tight md:text-5xl">
                  More than a collection.
                  <span className="block text-orange-400">
                    A discovery experience.
                  </span>
                </h2>

                <p className="mt-6 max-w-xl leading-8 text-slate-300">
                  BookNest is a book discovery platform built to demonstrate
                  how web scraping, backend engineering, databases, and modern
                  frontend technologies can work together to transform
                  information into an engaging digital experience.
                </p>

                <a
                  href="#catalogue"
                  className="mt-8 inline-flex items-center gap-3 rounded-full bg-orange-500 px-7 py-4 text-sm font-bold text-white transition hover:bg-orange-400"
                >
                  Discover the collection
                  <ArrowRight size={18} />
                </a>
              </div>

              <div className="relative">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm md:p-10">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-500/15 text-orange-400">
                    <BookOpen size={34} />
                  </div>

                  <h3 className="mt-7 text-2xl font-bold">
                    Our Mission
                  </h3>

                  <p className="mt-4 leading-8 text-slate-300">
                    To make book information easier to discover, organize,
                    and explore through thoughtfully engineered technology.
                  </p>

                  <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-7">
                    <div>
                      <p className="text-3xl font-black text-orange-400">
                        Python
                      </p>
                      <p className="mt-2 text-xs text-slate-400">
                        Backend powered
                      </p>
                    </div>

                    <div>
                      <p className="text-3xl font-black text-orange-400">
                        React
                      </p>
                      <p className="mt-2 text-xs text-slate-400">
                        Interactive frontend
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* How it works */}
          <div className="border-t border-white/10 px-7 py-16 md:px-16">
            <div className="mb-10 text-center">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
                Behind the experience
              </span>

              <h3 className="mt-3 text-3xl font-black">
                How BookNest Works
              </h3>

              <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-400">
                A simple journey from extracting information to making
                it accessible and useful.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {processSteps.map((step) => {
                const Icon = step.icon

                return (
                  <div
                    key={step.number}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition duration-300 hover:-translate-y-1 hover:border-orange-400/40 hover:bg-white/[0.07]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-3xl font-black text-orange-400/40">
                        {step.number}
                      </span>

                      <Icon className="text-orange-400" size={25} />
                    </div>

                    <h4 className="mt-7 text-xl font-bold">
                      {step.title}
                    </h4>

                    <p className="mt-3 text-sm leading-7 text-slate-400">
                      {step.description}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Technology */}
          <div className="border-t border-white/10 px-7 py-16 md:px-16">
            <div className="mb-10">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
                The technology
              </span>

              <h3 className="mt-3 text-3xl font-black">
                Built with Powerful Tools
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
                A combination of modern technologies working together
                to deliver the BookNest experience.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {technologies.map((technology) => {
                const Icon = technology.icon

                return (
                  <div
                    key={technology.name}
                    className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-orange-400/40"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 text-orange-400">
                      <Icon size={21} />
                    </div>

                    <div>
                      <h4 className="font-bold">
                        {technology.name}
                      </h4>

                      <p className="mt-2 text-xs leading-6 text-slate-400">
                        {technology.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Closing CTA */}
          <div className="border-t border-white/10 bg-orange-500 px-7 py-12 text-center md:px-16">
            <ShieldCheck
              size={35}
              className="mx-auto text-white/80"
            />

            <h3 className="mt-5 text-2xl font-black md:text-3xl">
              Your next great read is waiting.
            </h3>

            <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-white/80">
              Take a moment to explore the collection and discover
              something new.
            </p>

            <a
              href="#catalogue"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-orange-600 transition hover:bg-slate-900 hover:text-white"
            >
              Explore Books
              <ArrowRight size={17} />
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-8 sm:px-8 md:flex-row lg:px-12">
          <a
            href="#home"
            className="flex items-center gap-2 text-xl font-black tracking-tight text-slate-900"
          >
            <BookOpen className="text-orange-500" size={25} />
            BookNest
          </a>

          <p className="text-center text-xs font-medium text-slate-500">
            © 2026 BookNest. Built by IndispensableGee
          </p>

          <a
            href="#home"
            className="text-sm font-bold text-orange-600 transition hover:text-orange-700"
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  )
}
