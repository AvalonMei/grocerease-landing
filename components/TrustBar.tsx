const stats = [
  { value: "20+", label: "Local stores" },
  { value: "5", label: "Pittsburgh neighborhoods" },
  { value: "Real-time", label: "Stock alerts" },
  { value: "Free", label: "For shoppers" },
];

export default function TrustBar() {
  return (
    <section className="bg-gray-50 border-y border-gray-100 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl sm:text-3xl font-display font-semibold text-brand-600">
                {stat.value}
              </div>
              <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
