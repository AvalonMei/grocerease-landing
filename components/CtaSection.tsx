export default function CtaSection() {
  return (
    <section className="bg-gradient-to-br from-brand-800 via-brand-600 to-dark-800 py-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight">
          Pittsburgh&apos;s grocery stores,
          <br />
          finally on the map.
        </h2>
        <p className="text-white/70 text-lg mt-5 max-w-xl mx-auto leading-relaxed">
          GrocerEase is free for shoppers. List your store for free. No
          subscriptions, no fees — just better connections between neighbors.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
          <a
            href="#"
            className="w-full sm:w-auto text-center bg-white hover:bg-brand-50 text-brand-800 font-semibold px-8 py-3.5 rounded-full text-base transition-colors shadow-lg"
          >
            Start discovering stores
          </a>
          <a
            href="#"
            className="w-full sm:w-auto text-center border border-white/30 text-white hover:border-white/60 hover:bg-white/5 px-8 py-3.5 rounded-full text-base transition-colors"
          >
            List your store →
          </a>
        </div>
      </div>
    </section>
  );
}
