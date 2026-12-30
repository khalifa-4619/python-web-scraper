import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, BookOpen, Sparkles, Star } from 'lucide-react'

const floatingBooks = [
  {
    title: 'THE ART OF\nREADING',
    author: 'A WORLD OF IDEAS',
    color: 'bg-orange-500',
    rotation: '-rotate-12',
    position: 'left-2 top-20',
    delay: 0.2,
  },
  {
    title: 'BEYOND\nTHE PAGES',
    author: 'DISCOVER MORE',
    color: 'bg-indigo-600',
    rotation: 'rotate-6',
    position: 'right-4 top-5',
    delay: 0.4,
  },
  {
    title: 'NEW\nHORIZONS',
    author: 'A JOURNEY BEGINS',
    color: 'bg-emerald-700',
    rotation: 'rotate-12',
    position: 'bottom-5 left-20',
    delay: 0.6,
  },
]

export default function Hero() {
  const shouldReduceMotion = useReducedMotion()

  const transition = {
    duration: shouldReduceMotion ? 0 : 0.8,
    ease: 'easeOut',
  }

  return (
    <section
      id="home"
      className="relative isolate mt-5 overflow-hidden rounded-[2rem] bg-[#101827] px-7 py-20 text-white shadow-2xl shadow-slate-900/10 md:px-14 md:py-24 lg:px-16"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-32 -top-40 h-[500px] w-[500px] rounded-full bg-orange-500/10 blur-[100px]" />

        <div className="absolute -bottom-40 left-1/3 h-[400px] w-[400px] rounded-full bg-indigo-500/10 blur-[100px]" />

        <div className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'radial-gradient(#ffffff 1px, transparent 1px)',
            backgroundSize: '25px 25px',
          }}
        />
      </div>

      <div className="relative z-10 grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">

        {/* Left: Hero content */}
        <div className="max-w-2xl">

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={transition}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-400/10 px-4 py-2"
          >
            <Sparkles size={14} className="text-orange-400" />

            <span className="text-[11px] font-bold tracking-[0.18em] text-orange-300">
              YOUR NEXT GREAT READ STARTS HERE
            </span>
          </motion.div>

          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...transition, delay: 0.15 }}
            className="text-5xl font-black leading-[1.08] tracking-tight md:text-6xl lg:text-7xl"
          >
            Discover
            <br />
            stories.

            <span className="mt-2 block bg-gradient-to-r from-orange-300 via-orange-400 to-amber-500 bg-clip-text text-transparent">
              Explore worlds.
            </span>
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...transition, delay: 0.3 }}
            className="mt-7 max-w-lg text-base leading-8 text-slate-300 md:text-lg"
          >
            Every great adventure begins with a book. Explore fascinating
            titles, discover new favourites and find your next unforgettable
            read.
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...transition, delay: 0.45 }}
            className="mt-9 flex flex-wrap items-center gap-5"
          >
            <motion.a
              href="#catalogue"
              whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
              className="group inline-flex items-center gap-3 rounded-full bg-orange-500 px-7 py-4 font-bold text-white shadow-lg shadow-orange-500/20 transition-colors hover:bg-orange-400"
            >
              Explore Collection

              <ArrowRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </motion.a>

            <a
              href="#about"
              className="text-sm font-semibold text-slate-300 transition hover:text-orange-300"
            >
              Discover our story
            </a>
          </motion.div>

          {/* Small trust / discovery indicator */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="mt-12 flex items-center gap-3 border-t border-white/10 pt-7"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
              <BookOpen size={19} className="text-orange-400" />
            </div>

            <div>
              <p className="text-sm font-bold text-white">
                A world of books awaits
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Explore. Discover. Enjoy.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right: Animated book composition */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: shouldReduceMotion ? 0 : 1, delay: 0.2 }}
          className="relative mx-auto h-[340px] w-full max-w-[440px] md:h-[420px]"
        >

          {/* Decorative central glow */}
          <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/15 blur-3xl" />

          {/* Floating books */}
          {floatingBooks.map((book) => (
            <motion.div
              key={book.title}
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      y: [0, -13, 0],
                      rotate: [0, 2, 0],
                    }
              }
              transition={{
                duration: 5,
                delay: book.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className={`absolute ${book.position} ${book.rotation} z-10`}
            >
              <div className={`relative flex h-52 w-36 flex-col justify-between overflow-hidden rounded-r-xl rounded-l-sm ${book.color} p-5 shadow-2xl shadow-black/30 md:h-60 md:w-40`}>
                <div className="absolute left-0 top-0 h-full w-2 bg-black/15" />

                <div className="absolute inset-3 border border-white/20" />

                <div className="relative">
                  <p className="text-[8px] font-bold tracking-[0.2em] text-white/70">
                    BOOKNEST EDITION
                  </p>

                  <div className="mt-8 text-xl font-black leading-tight tracking-tight text-white">
                    {book.title.split('\n').map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="relative text-[8px] font-bold tracking-widest text-white/70">
                  {book.author}
                </p>
              </div>
            </motion.div>
          ))}

          {/* Floating rating badge */}
          <motion.div
            animate={
              shouldReduceMotion
                ? undefined
                : { y: [0, -8, 0] }
            }
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute right-0 top-28 z-20 rounded-2xl border border-white/10 bg-white/10 p-4 shadow-xl backdrop-blur-xl md:-right-2"
          >
            <div className="flex items-center gap-2">
              <Star size={16} fill="#fb923c" className="text-orange-400" />

              <span className="text-sm font-bold text-white">
                Discover more
              </span>
            </div>

            <p className="mt-1 text-xs text-slate-300">
              Find your next favourite
            </p>
          </motion.div>

          {/* Decorative small badge */}
          <div className="absolute bottom-3 right-8 z-20 rounded-xl border border-white/10 bg-slate-800/90 px-4 py-3 shadow-xl backdrop-blur-md">
            <p className="text-xs font-semibold text-orange-300">
              ✦ Endless possibilities
            </p>
          </div>
        </motion.div>

      </div>

      {/* Bottom decorative line */}
      <div className="pointer-events-none absolute bottom-0 left-16 right-16 h-px bg-gradient-to-r from-transparent via-orange-400/40 to-transparent" />
    </section>
  )
}
