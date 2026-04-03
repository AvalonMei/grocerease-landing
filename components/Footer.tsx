const shopperLinks = [
  { label: "Find Stores", href: "#" },
  { label: "Browse Deals", href: "#" },
  { label: "Map View", href: "#" },
  { label: "Set Stock Alerts", href: "#" },
];

const ownerLinks = [
  { label: "List Your Store", href: "#" },
  { label: "Owner Dashboard", href: "#" },
  { label: "Post Inventory", href: "#" },
  { label: "Manage Deals", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-dark-950 text-white/50 py-16 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-1 mb-3">
              <span className="text-lg font-display font-semibold text-brand-400">
                Local
              </span>
              <span className="text-lg font-display font-semibold text-brand-700">
                Grocer
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              Pittsburgh&apos;s hyperlocal grocery discovery platform. Connecting
              shoppers with the neighborhood stores that serve them.
            </p>
            <p className="text-xs mt-4 text-white/30">
              © 2025 PGH Local Grocers · CMU 17-356
            </p>
          </div>

          {/* Shoppers */}
          <div>
            <div className="text-white/80 text-xs font-bold tracking-widest uppercase mb-4">
              Shoppers
            </div>
            <ul className="space-y-2.5">
              {shopperLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm hover:text-white/80 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Store Owners */}
          <div>
            <div className="text-white/80 text-xs font-bold tracking-widest uppercase mb-4">
              Store Owners
            </div>
            <ul className="space-y-2.5">
              {ownerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm hover:text-white/80 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 text-xs text-white/25 text-center">
          Built with Next.js · Tailwind CSS · Deployed on GitHub Pages
        </div>
      </div>
    </footer>
  );
}
