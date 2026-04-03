const categories = [
  { label: "Asian Groceries", emoji: "🥢" },
  { label: "Halal", emoji: "☪️" },
  { label: "Organic", emoji: "🌿" },
  { label: "Produce", emoji: "🥦" },
  { label: "EBT Accepted", emoji: "💳" },
];

export default function CategoryShowcase() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs font-bold tracking-widest text-brand-500 uppercase mb-3">
          Store categories
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-gray-900 mb-10">
          Browse by what matters to you.
        </h2>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {categories.map((cat) => (
            <div
              key={cat.label}
              className="flex items-center gap-2 px-5 py-3 rounded-full border-2 border-brand-200 bg-brand-50 text-brand-800 font-medium text-sm hover:bg-brand-100 hover:border-brand-400 transition-all hover:scale-105 cursor-default select-none"
            >
              <span className="text-lg">{cat.emoji}</span>
              {cat.label}
            </div>
          ))}
        </div>

        <p className="text-sm text-gray-400 mt-8">
          Filter chips combine — show me Halal + Organic stores in Squirrel
          Hill.
        </p>
      </div>
    </section>
  );
}
