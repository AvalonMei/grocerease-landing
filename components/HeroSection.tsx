export default function HeroSection() {
  return (
    <section className="relative bg-dark-950 overflow-hidden">
      {/* Gradient blobs */}
      <div
        aria-hidden="true"
        className="absolute -top-32 -left-32 w-[600px] h-[400px] bg-brand-700 opacity-20 blur-3xl rounded-full pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 w-[500px] h-[300px] bg-brand-600 opacity-10 blur-3xl rounded-full pointer-events-none"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-0 sm:pt-28">
        {/* Eyebrow */}
        <div className="flex justify-center mb-6">
          <span className="inline-flex items-center gap-2 bg-brand-950 border border-brand-800 text-brand-300 text-xs font-semibold tracking-wider uppercase px-4 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 bg-brand-400 rounded-full animate-pulse" />
            Pittsburgh&apos;s grocery discovery platform
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-center font-display font-semibold leading-tight tracking-tight text-4xl sm:text-5xl lg:text-7xl text-white max-w-4xl mx-auto">
          Know what&apos;s{" "}
          <span className="bg-gradient-to-r from-brand-300 via-brand-200 to-brand-400 bg-clip-text text-transparent">
            in stock
          </span>{" "}
          before you leave the house.
        </h1>

        {/* Sub-copy */}
        <p className="text-center text-lg sm:text-xl text-white/60 max-w-2xl mx-auto mt-6 leading-relaxed">
          GrocerEase connects Pittsburgh shoppers with neighborhood grocery
          stores — real-time inventory, local deals, and stock alerts. No more
          wasted trips.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
          <a
            href="#"
            className="w-full sm:w-auto text-center bg-brand-500 hover:bg-brand-400 text-white font-semibold px-8 py-3.5 rounded-full text-base transition-colors shadow-lg shadow-brand-900/40"
          >
            Find stores near me
          </a>
          <a
            href="#"
            className="w-full sm:w-auto text-center border border-white/20 text-white/80 hover:text-white hover:border-white/40 px-8 py-3.5 rounded-full text-base transition-colors"
          >
            List your store →
          </a>
        </div>

        {/* Mock UI strip */}
        <div className="relative mt-16 max-w-4xl mx-auto" aria-hidden="true">
          <div className="rounded-t-2xl border border-white/10 overflow-hidden bg-gray-950 pointer-events-none">
            {/* Browser chrome */}
            <div className="bg-[#1a1a1a] px-4 py-3 flex items-center gap-3 border-b border-white/10">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500/70" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <span className="w-3 h-3 rounded-full bg-green-500/70" />
              </div>
              <div className="flex-1 bg-white/10 rounded-md px-3 py-1 text-xs text-white/40 max-w-xs mx-auto text-center">
                grocerease.app
              </div>
            </div>

            {/* Mock app content */}
            <div className="bg-gray-50 p-4">
              {/* Filter chips */}
              <div className="flex gap-2 mb-4 flex-wrap">
                <span className="px-3 py-1 rounded-full bg-brand-600 text-white text-xs font-medium">
                  🥢 Asian
                </span>
                <span className="px-3 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-200 text-xs font-medium">
                  ☪️ Halal
                </span>
                <span className="px-3 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-200 text-xs font-medium">
                  🌿 Organic
                </span>
                <span className="px-3 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-200 text-xs font-medium">
                  💳 EBT
                </span>
              </div>

              {/* Store cards grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  {
                    name: "Lotus Asian Market",
                    neighborhood: "Squirrel Hill",
                    tag: "🥢 Asian Groceries",
                    dist: "0.4 mi",
                  },
                  {
                    name: "Crescent Halal Store",
                    neighborhood: "Shadyside",
                    tag: "☪️ Halal",
                    dist: "0.9 mi",
                  },
                  {
                    name: "Three Rivers Organic",
                    neighborhood: "East Liberty",
                    tag: "🌿 Organic",
                    dist: "1.2 mi",
                  },
                ].map((store) => (
                  <div
                    key={store.name}
                    className="bg-white rounded-xl border border-gray-200 p-3 shadow-sm"
                  >
                    <div className="w-full h-16 bg-brand-50 rounded-lg mb-2 flex items-center justify-center text-2xl">
                      {store.tag.split(" ")[0]}
                    </div>
                    <div className="font-semibold text-gray-900 text-xs truncate">
                      {store.name}
                    </div>
                    <div className="text-gray-500 text-xs">
                      {store.neighborhood}
                    </div>
                    <div className="mt-1.5 flex items-center justify-between">
                      <span className="text-xs bg-brand-50 text-brand-700 px-2 py-0.5 rounded-full">
                        {store.tag}
                      </span>
                      <span className="text-xs text-gray-400">{store.dist}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Fade-out gradient */}
          <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-dark-950 to-transparent" />
        </div>
      </div>
    </section>
  );
}
