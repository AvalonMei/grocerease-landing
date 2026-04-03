const testimonials = [
  {
    quote:
      "I checked GrocerEase before my Sunday trip and found the Pakistani grocery on Murray Ave actually had fresh fenugreek. Saved me the whole drive.",
    name: "Sarah K.",
    location: "Squirrel Hill",
  },
  {
    quote:
      "The deals feed is the first thing I open on Fridays. The halal butcher near me posts every week — I've saved so much money.",
    name: "Ahmad R.",
    location: "Shadyside",
  },
  {
    quote:
      "As someone relying on EBT, knowing which stores accept it before I leave is genuinely life-changing. Thank you for building this.",
    name: "Maria T.",
    location: "East Liberty",
  },
];

function StarRating() {
  return (
    <div className="flex gap-0.5 mb-4">
      {[...Array(5)].map((_, i) => (
        <span key={i} className="text-amber-400 text-sm">
          ★
        </span>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section className="bg-gray-50 py-24 border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-xs font-bold tracking-widest text-brand-500 uppercase mb-3">
            What shoppers say
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-gray-900">
            Shoppers love knowing before they go.
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm"
            >
              <StarRating />
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 font-semibold text-sm">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">
                    {t.name}
                  </div>
                  <div className="text-xs text-gray-400">{t.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
