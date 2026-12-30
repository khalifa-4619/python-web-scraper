export default function Navbar() {
  return (
    <nav className="flex items-center justify-between py-6">
      <a href="/" className="text-2xl font-black tracking-tight text-slate-900">
        Book<span className="text-orange-500">Nest.</span>
      </a>

      <div className="hidden gap-8 text-sm font-medium text-slate-600 md:flex">
        <a href="#home" className="hover:text-orange-500">Home</a>
        <a href="#catalogue" className="hover:text-orange-500">Explore Books</a>
        <a href="#about" className="hover:text-orange-500">About</a>
      </div>

      <a
        href="#catalogue"
        className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-500"
      >
        Discover Books →
      </a>
    </nav>
  )
}
