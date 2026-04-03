import { Navigation, Search, Bell } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Navigation,
    title: "Enable your location",
    description:
      "Allow location access or pick your Pittsburgh neighborhood from the list. GrocerEase finds stores within 10 miles of you.",
  },
  {
    number: "02",
    icon: Search,
    title: "Discover stores and deals",
    description:
      "Browse store cards, filter by specialty, check the deals feed, and view fresh inventory updates posted by owners.",
  },
  {
    number: "03",
    icon: Bell,
    title: "Set alerts, shop smarter",
    description:
      "Create a free account and set stock alerts. We'll notify you the moment your item is available — no more wasted trips.",
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-gray-50 py-24 border-y border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-bold tracking-widest text-brand-500 uppercase mb-3">
            How it works
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-gray-900">
            Three steps to the freshest produce in Pittsburgh.
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm relative overflow-hidden"
            >
              {/* Large step number — decorative background */}
              <div className="font-display text-7xl font-bold text-brand-100 leading-none select-none mb-4">
                {step.number}
              </div>
              {/* Icon */}
              <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center mb-4">
                <step.icon size={20} className="text-brand-600" />
              </div>
              <h3 className="font-semibold text-gray-900 text-lg mb-2">
                {step.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
