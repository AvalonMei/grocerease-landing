import { Store, Package, Tag, LayoutDashboard } from "lucide-react";

const ownerFeatures = [
  {
    icon: Store,
    title: "Create your store profile",
    description:
      "Add your address, hours, categories, and a description. Go live in minutes.",
  },
  {
    icon: Package,
    title: "Post fresh inventory updates",
    description:
      "Tell shoppers what just arrived — mango, basmati rice, halal chicken — in one tap.",
  },
  {
    icon: Tag,
    title: "Publish weekly deals",
    description:
      "Post a time-limited deal with price info. Shoppers see it in the deals feed instantly.",
  },
  {
    icon: LayoutDashboard,
    title: "Owner dashboard",
    description:
      "Manage active deals, edit posts, and update your store profile from one central place.",
  },
];

function DashboardMockup() {
  return (
    <div className="bg-dark-800 rounded-2xl border border-white/10 p-5 shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <div className="text-white font-semibold text-sm">
            Crescent Halal Store
          </div>
          <div className="text-white/40 text-xs mt-0.5">Owner dashboard</div>
        </div>
        <div className="w-8 h-8 rounded-full bg-brand-700 flex items-center justify-center text-sm">
          🏪
        </div>
      </div>

      {/* New post form */}
      <div className="bg-dark-950 rounded-xl border border-white/10 p-4 mb-4">
        <div className="text-white/60 text-xs font-medium mb-2">
          Post a fresh update
        </div>
        <div className="bg-white/5 rounded-lg px-3 py-2.5 text-sm text-white/50 border border-white/10 mb-3">
          Fresh biryani rice — just arrived today
        </div>
        <button className="w-full bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold py-2 rounded-lg transition-colors">
          Post update
        </button>
      </div>

      {/* Active deals */}
      <div className="text-white/60 text-xs font-medium mb-2 uppercase tracking-wider">
        Active deals
      </div>
      <div className="space-y-2">
        {[
          { title: "Halal Chicken Thighs — 20% off", expiry: "3 days left" },
          { title: "Lamb Chops — $8.99/lb", expiry: "5 days left" },
        ].map((deal, i) => (
          <div
            key={i}
            className="bg-dark-950 rounded-lg border border-white/10 px-3 py-2.5 flex items-center justify-between"
          >
            <span className="text-white/80 text-xs">{deal.title}</span>
            <span className="text-amber-400 text-xs shrink-0 ml-2">
              {deal.expiry}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function OwnerSection() {
  return (
    <section id="for-owners" className="bg-dark-900 py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-14">
          <p className="text-xs font-bold tracking-widest text-brand-400 uppercase mb-3">
            For store owners
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white max-w-2xl leading-snug">
            Own a neighborhood grocery store in Pittsburgh?
          </h2>
          <p className="text-white/60 text-lg mt-4 max-w-2xl leading-relaxed">
            List your store for free. Post inventory updates in under 60
            seconds. Reach shoppers who are already looking for what you carry.
          </p>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Feature cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ownerFeatures.map((feature, i) => (
              <div
                key={i}
                className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/[0.07] transition-colors"
              >
                <div className="w-9 h-9 rounded-lg bg-brand-900 border border-brand-800 flex items-center justify-center mb-4">
                  <feature.icon size={17} className="text-brand-400" />
                </div>
                <h3 className="text-white font-semibold text-sm mb-1.5">
                  {feature.title}
                </h3>
                <p className="text-white/50 text-xs leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* Dashboard mockup */}
          <DashboardMockup />
        </div>

        {/* CTA */}
        <div className="mt-12">
          <a
            href="#"
            className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-400 text-white font-semibold px-8 py-3.5 rounded-full text-base transition-colors shadow-lg shadow-brand-900/40"
          >
            List your store — it&apos;s free
            <span aria-hidden="true">→</span>
          </a>
          <p className="text-white/30 text-xs mt-3 ml-1">
            No subscription. No fees. Just better connections.
          </p>
        </div>
      </div>
    </section>
  );
}
