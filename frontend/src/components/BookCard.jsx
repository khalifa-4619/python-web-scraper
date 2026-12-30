import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import {
  BookOpen,
  ExternalLink,
  Star,
  ShoppingBag,
} from 'lucide-react'

export default function BookCard({ book, index = 0 }) {
  const [imageError, setImageError] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  const showImage = book.image_url && !imageError

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.05, 0.3),
      }}
      whileHover={shouldReduceMotion ? undefined : { y: -7 }}
      className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl"
    >
      {/* Cover */}
      <div className="relative flex h-72 items-center justify-center overflow-hidden bg-[#f1eee9] p-6">
        {showImage ? (
          <img
            src={book.image_url}
            alt={`Cover of ${book.title}`}
            loading="lazy"
            onError={() => setImageError(true)}
            className="h-full w-full object-contain drop-shadow-xl transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center rounded-xl bg-gradient-to-br from-slate-800 to-slate-950 px-5 text-center shadow-lg">
            <BookOpen
              size={38}
              strokeWidth={1.2}
              className="mb-5 text-orange-400"
            />

            <h3 className="line-clamp-4 text-lg font-black leading-tight text-white">
              {book.title}
            </h3>

            <div className="mt-5 h-0.5 w-12 bg-orange-400" />

            <p className="mt-4 text-[9px] font-bold tracking-[0.2em] text-slate-400">
              BOOKNEST
            </p>
          </div>
        )}

        {/* Availability */}
        <div
          className={`absolute right-3 top-3 rounded-full px-3 py-1.5 text-[10px] font-bold shadow-sm backdrop-blur-md ${
            book.availability
              ? 'bg-white/90 text-emerald-700'
              : 'bg-white/90 text-red-600'
          }`}
        >
          {book.availability ? 'IN STOCK' : 'UNAVAILABLE'}
        </div>

        {/* Quick action */}
        <a
          href={book.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${book.title} on source website`}
          className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-3 items-center justify-center rounded-full bg-orange-500 text-white opacity-0 shadow-lg transition-all duration-300 hover:bg-orange-600 group-hover:translate-y-0 group-hover:opacity-100 focus:translate-y-0 focus:opacity-100"
        >
          <ExternalLink size={17} />
        </a>
      </div>

      {/* Details */}
      <div className="p-5">
        <div className="flex items-center gap-1.5">
          <Star
            size={14}
            fill="#f59e0b"
            className="text-amber-500"
          />

          <span className="text-xs font-bold text-slate-700">
            {book.rating}/5
          </span>

          <span className="ml-auto text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            BookNest pick
          </span>
        </div>

        <h3 className="mt-3 line-clamp-2 min-h-12 text-sm font-bold leading-6 text-slate-900 transition-colors group-hover:text-orange-600">
          {book.title}
        </h3>

        <div className="mt-5 flex items-end justify-between border-t border-slate-100 pt-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Price
            </p>

            <p className="mt-1 text-xl font-black text-slate-900">
              {book.currency === 'GBP' ? '£' : ''}
              {Number(book.price).toFixed(2)}
            </p>
          </div>

          <a
            href={book.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-xs font-bold text-white transition hover:bg-orange-500"
          >
            <ShoppingBag size={14} />
            Explore
          </a>
        </div>
      </div>
    </motion.article>
  )
}
