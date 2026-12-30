export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden rounded-[2rem] bg-slate-900 px-7 py-20 text-white md:px-16 md:py-28">
      <div className="relative z-10 max-w-2xl">
        <span className="mb-6 inline-block rounded-full border border-white/20 px-4 py-2 text-xs font-semibold tracking-widest text-orange-300">
          YOUR NEXT GREAT READ STARTS HERE
        </span>

        <h1 className="text-5xl font-black leading-tight tracking-tight md:text-7xl">
          Discover stories.
          <span className="block text-orange-400">Explore worlds.</span>
        </h1>

        <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-300">
          Explore an incredible collection of books, discover new favourites
          and find your next unforgettable read.
        </p>

        <a
          href="#catalogue"
          className="mt-9 inline-block rounded-full bg-orange-500 px-8 py-4 font-bold text-white transition hover:bg-orange-400"
        >
          Explore Collection →
        </a>
      </div>

      <div className="pointer-events-none absolute -right-20 -top-20 h-96 w-96 rounded-full bg-orange-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 right-20 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
    </section>
  )
}
