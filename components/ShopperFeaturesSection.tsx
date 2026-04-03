import { MapPin, Filter, BellRing, Tag, Navigation } from "lucide-react";

function LocationGraphic() {
  return (
    <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
      {/* Filter chips */}
      <div className="flex flex-wrap gap-2 mb-5">
        {["🥢 Asian", "☪️ Halal", "🌿 Organic", "🥦 Produce", "💳 EBT"].map(
          (chip, i) => (
            <span
              key={i}
              className={`px-3 py-1 rounded-full text-xs font-medium border ${
                i === 0
                  ? "bg-brand-600 text-white border-brand-600"
                  : "bg-white text-brand-700 border-brand-200"
              }`}
            >
              {chip}
            </span>
          )
        )}
      </div>
      {/* Store list */}
      <div className="space-y-2">
        {[
          { name: "Lotus Asian Market", hood: "Squirrel Hill", dist: "0.4 mi", emoji: "🥢" },
          { name: "Tokyo Mart", hood: "Oakland", dist: "0.7 mi", emoji: "🥢" },
          { name: "Crescent Halal", hood: "Shadyside", dist: "1.1 mi", emoji: "☪️" },
        ].map((store) => (
          <div
            key={store.name}
            className="bg-white rounded-xl border border-gray-100 px-4 py-3 flex items-center justify-between shadow-sm"
          >
            <div className="flex items-center gap-3">
              <span className="text-xl">{store.emoji}</span>
              <div>
                <div className="text-sm font-semibold text-gray-900">
                  {store.name}
                </div>
                <div className="text-xs text-gray-500">{store.hood}</div>
              </div>
            </div>
            <span className="text-xs text-brand-600 font-medium">
              {store.dist}
            </span>
          </div>
        ))}
      </div>
      {/* Map toggle */}
      <div className="mt-4 flex gap-2">
        <button className="flex-1 py-2 text-xs rounded-lg bg-brand-600 text-white font-medium">
          📋 List
        </button>
        <button className="flex-1 py-2 text-xs rounded-lg bg-white border border-gray-200 text-gray-600 font-medium">
          🗺️ Map
        </button>
      </div>
    </div>
  );
}

function DealsGraphic() {
  return (
    <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 space-y-3">
      {[
        {
          store: "Lotus Asian Market",
          deal: "Ripe Mangoes — $0.49 each",
          expiry: "Expires today",
          urgent: true,
        },
        {
          store: "Three Rivers Organic",
          deal: "Organic Eggs — $3.99/dozen",
          expiry: "2 days left",
          urgent: false,
        },
        {
          store: "Crescent Halal Store",
          deal: "Halal Chicken Thighs — 20% off",
          expiry: "3 days left",
          urgent: false,
        },
      ].map((deal, i) => (
        <div
          key={i}
          className="bg-white rounded-xl border border-gray-100 px-4 py-3 shadow-sm"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="text-xs text-gray-500 mb-0.5">{deal.store}</div>
              <div className="text-sm font-semibold text-gray-900">
                {deal.deal}
              </div>
            </div>
            <span
              className={`shrink-0 text-xs font-medium px-2 py-0.5 rounded-full ${
                deal.urgent
                  ? "bg-red-50 text-red-600 border border-red-100"
                  : "bg-amber-50 text-amber-700 border border-amber-100"
              }`}
            >
              {deal.expiry}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

function AlertGraphic() {
  return (
    <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
      {/* Alert creation */}
      <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm mb-3">
        <div className="text-xs text-gray-500 mb-2 font-medium">
          Create stock alert
        </div>
        <div className="bg-gray-50 rounded-lg px-3 py-2 text-sm text-gray-400 border border-gray-200 mb-3">
          e.g. &quot;Basmati rice&quot;, &quot;Fenugreek&quot;...
        </div>
        <div className="text-xs text-gray-500 mb-2 font-medium">At store</div>
        <div className="bg-brand-50 rounded-lg px-3 py-2 text-sm text-brand-700 border border-brand-200 mb-3">
          Woodlands Grocery · Squirrel Hill
        </div>
        <button className="w-full bg-brand-600 text-white text-sm font-medium py-2 rounded-lg">
          Set alert
        </button>
      </div>
      {/* Notification preview */}
      <div className="bg-brand-50 rounded-xl border border-brand-100 px-4 py-3 flex items-start gap-3">
        <BellRing size={16} className="text-brand-600 mt-0.5 shrink-0" />
        <div>
          <div className="text-xs font-semibold text-brand-800">
            Basmati Rice is back in stock!
          </div>
          <div className="text-xs text-brand-600 mt-0.5">
            Woodlands Grocery just posted a fresh update.
          </div>
        </div>
      </div>
    </div>
  );
}

const features = [
  {
    eyebrow: "📍 Find stores",
    headline: "Discover what's nearby, sorted by distance.",
    body: "See every participating store within 10 miles of your location. Filter by Halal, Organic, Asian Groceries, EBT Accepted, or Produce — or combine filters to find exactly what you need.",
    bullets: [
      { icon: Navigation, text: "Precise geolocation or manual neighborhood pick" },
      { icon: Filter, text: "Combine multiple filters at once" },
      { icon: MapPin, text: "Switch between list view and interactive map" },
    ],
    graphic: <LocationGraphic />,
    reverse: false,
  },
  {
    eyebrow: "🏷️ Weekly deals",
    headline: "Fresh deals from stores around your neighborhood.",
    body: "Browse time-sensitive offers posted directly by store owners. Urgent deals are flagged so you never miss a same-day bargain.",
    bullets: [
      { icon: Tag, text: "Updated by store owners in real time" },
      { icon: BellRing, text: "Expiry urgency labels (today, 2 days left)" },
      { icon: Filter, text: "Deals feed across all Pittsburgh stores" },
    ],
    graphic: <DealsGraphic />,
    reverse: true,
  },
  {
    eyebrow: "🔔 Stock alerts",
    headline: "Get notified when your item lands on the shelf.",
    body: "Set a stock alert for any item at any store. When the owner posts a fresh inventory update, you're notified instantly. No more calling ahead.",
    bullets: [
      { icon: BellRing, text: "Alert on any item at any store" },
      { icon: Navigation, text: "Follow whole stores for all their updates" },
      { icon: MapPin, text: "Manage all alerts in one place" },
    ],
    graphic: <AlertGraphic />,
    reverse: false,
  },
];

export default function ShopperFeaturesSection() {
  return (
    <section id="features" className="bg-white py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-20">
          <p className="text-xs font-bold tracking-widest text-brand-500 uppercase mb-3">
            For shoppers
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-gray-900">
            Everything you need to shop smarter.
          </h2>
        </div>

        {/* Feature blocks */}
        <div className="space-y-28">
          {features.map((feature, i) => (
            <div
              key={i}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center`}
            >
              {/* Text */}
              <div className={feature.reverse ? "lg:order-last" : ""}>
                <p className="text-xs font-bold tracking-widest text-brand-500 uppercase mb-3">
                  {feature.eyebrow}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-gray-900 leading-snug mb-4">
                  {feature.headline}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {feature.body}
                </p>
                <ul className="space-y-3">
                  {feature.bullets.map((bullet, j) => (
                    <li key={j} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-brand-50 flex items-center justify-center shrink-0">
                        <bullet.icon size={13} className="text-brand-600" />
                      </div>
                      <span className="text-sm text-gray-600">{bullet.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Graphic */}
              <div className={feature.reverse ? "" : "lg:order-last"}>
                {feature.graphic}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
