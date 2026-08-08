import { Truck, HandCoins, Tag, Headset } from "lucide-react";

const reasons = [
  {
    icon: Truck,
    title: "Nationwide Delivery",
    description: "We ship to every state — from Lagos to Maiduguri.",
  },
  {
    icon: HandCoins,
    title: "Pay on Delivery",
    description: "Inspect your order first, pay only when it arrives.",
  },
  {
    icon: Tag,
    title: "Affordable Prices",
    description: "Quality frames without the showroom markup.",
  },
  {
    icon: Headset,
    title: "Customer Support",
    description: "Real people on WhatsApp, ready to help you choose.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-ink text-bone">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="text-center">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-tortoise">
            Why ClearView
          </p>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl font-medium tracking-tight">
            Built around how you actually shop.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border border-bone/10 p-6 text-center transition-colors duration-300 hover:border-tortoise/50"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-tortoise/15">
                <Icon size={26} className="text-tortoise" />
              </div>
              <h3 className="mt-5 font-display text-lg font-medium">{title}</h3>
              <p className="mt-2 text-sm text-bone/60">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
