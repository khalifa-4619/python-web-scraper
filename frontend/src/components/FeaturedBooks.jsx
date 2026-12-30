import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ExternalLink,
  Star,
} from 'lucide-react'

function FeaturedBookCard({ book, index }) {
  const [imageError, setImageError] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  const showImage = book.image_url && !imageError

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.06, 0.3),
      }}
      whileHover={shouldReduceMotion ? undefined : { y: -7 }}
      className="group min-w-[245px] max-w-[245px] flex-shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl md:min-w-[265px] md:max-w-[265px]"
    >
      {/* Real book cover */}
      <div className="relative flex h-64 items-center justify-center overflow-hidden bg-[#f1eee9] p-5">
        {showImage ? (
          <img
            src={book.image_url}
            alt={`Cover of ${book.title}`}
            loading="lazy"
            onError={() => setImageError(true)}
            className="h-full w-full object-contain drop-shadow-xl transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center rounded-xl bg-gradient-to-br from-slate-800 to-slate-950 px-5 text-center">
            <BookOpen
              size={35}
              className="mb-5 text-orange-400"
            />

            <h3 className="line-clamp-3 text-lg font-black text-white">
              {book.title}
            </h3>

            <p className="mt-5 text-[10px] font-bold tracking-widest text-orange-300">
              BOOKNEST COLLECTION
            </p>
          </div>
        )}

        <div className="absolute right-3 top-3 rounded-full bg-slate-900/80 px-3 py-1.5 text-[10px] font-bold text-white backdrop-blur-md">
          FEATURED
        </div>
      </div>

      {/* Book details */}
      <div className="p-5">
        <h3 className="line-clamp-2 min-h-12 text-sm font-bold leading-6 text-slate-900">
          {book.title}
        </h3>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Star
              size={15}
              fill="#f59e0b"
              className="text-amber-500"
            />

            <span className="text-sm font-bold text-slate-700">
              {book.rating}/5
            </span>
          </div>

          <span
            className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
              book.availability
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-red-50 text-red-600'
            }`}
          >
            {book.availability ? 'In stock' : 'Unavailable'}
          </span>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Price
            </p>

            <p className="mt-1 text-lg font-black text-slate-900">
              {book.currency === 'GBP' ? '£' : ''}
              {Number(book.price).toFixed(2)}
            </p>
          </div>

          <a
            href={book.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${book.title} on source website`}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600 transition hover:bg-orange-500 hover:text-white"
          >
            <ExternalLink size={17} />
          </a>
        </div>
      </div>
    </motion.article>
  )
}

export default function FeaturedBooks({ books = [] }) {
  const carouselRef = useRef(null)

  if (!books.length) return null

  const featuredBooks = books.slice(0, 8)

  function scrollCarousel(direction) {
    if (!carouselRef.current) return

    carouselRef.current.scrollBy({
      left: direction * 310,
      behavior: 'smooth',
    })
  }

  return (
    <section className="py-16 md:py-20">
      <div className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
            Handpicked discoveries
          </span>

          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
            Featured Books
          </h2>

          <p className="mt-3 max-w-lg text-slate-500">
            A selection from our collection. Explore something
            interesting and find your next great read.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => scrollCarousel(-1)}
            aria-label="Scroll featured books left"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-orange-500 hover:bg-orange-500 hover:text-white"
          >
            <ArrowLeft size={19} />
          </button>

          <button
            onClick={() => scrollCarousel(1)}
            aria-label="Scroll featured books right"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-white transition hover:bg-orange-500"
          >
            <ArrowRight size={19} />
          </button>
        </div>
      </div>

      <div
        ref={carouselRef}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {featuredBooks.map((book, index) => (
          <div key={book.url || index} className="snap-start">
            <FeaturedBookCard
              book={book}
              index={index}
            />
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between">
        <p className="text-xs font-medium text-slate-400">
          Showing {featuredBooks.length} featured books
        </p>

        <a
          href="#catalogue"
          className="group inline-flex items-center gap-2 text-sm font-bold text-orange-600 hover:text-orange-700"
        >
          Explore all books

          <ArrowRight
            size={16}
            className="transition-transform group-hover:translate-x-1"
          />
        </a>
      </div>
    </section>
  )
}
