import NavMobileMenu from "./NavMobileMenu";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-sm bg-white/90 border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-1.5 shrink-0">
          <span className="text-xl font-display font-semibold text-brand-600">
            Local
          </span>
          <span className="text-xl font-display font-semibold text-brand-300">
            Grocer
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm text-gray-600">
          <a href="#features" className="hover:text-gray-900 transition-colors">
            Features
          </a>
          <a
            href="#how-it-works"
            className="hover:text-gray-900 transition-colors"
          >
            How it works
          </a>
          <a
            href="#for-owners"
            className="hover:text-gray-900 transition-colors"
          >
            For store owners
          </a>
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#"
            className="text-sm text-gray-600 hover:text-gray-900 transition-colors px-4 py-2"
          >
            Find stores
          </a>
          <a
            href="#"
            className="text-sm bg-brand-600 hover:bg-brand-700 text-white font-medium px-5 py-2 rounded-full transition-colors"
          >
            List your store
          </a>
        </div>

        {/* Mobile menu */}
        <NavMobileMenu />
      </div>
    </header>
  );
}
