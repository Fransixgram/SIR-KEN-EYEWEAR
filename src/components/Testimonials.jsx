import { Star } from "lucide-react";

const reviews = [
  {
    name: "Amaka O.",
    location: "Lagos",
    quote:
      "Ordered the Oxford Reader on a Tuesday, had it in hand by Thursday. Paid the delivery man on the spot — no stress at all.",
  },
  {
    name: "Chinedu E.",
    location: "Abuja",
    quote:
      "The Aviator Classic looks even better in person than the photos. Frame quality feels premium for the price.",
  },
  {
    name: "Blessing A.",
    location: "Port Harcourt",
    quote:
      "I messaged on WhatsApp with questions before ordering and got a reply in minutes. Genuinely helpful support team.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-bone">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="text-center">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-tortoise">
            Word on the Street
          </p>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl font-medium tracking-tight">
            Customers see it clearly too.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <figure
              key={review.name}
              className="flex flex-col rounded-2xl border border-line bg-white p-7 transition-shadow duration-300 hover:shadow-lg hover:shadow-ink/5"
            >
              <div className="flex gap-1 text-tortoise" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink/75">
                “{review.quote}”
              </blockquote>
              <figcaption className="mt-5 font-mono text-xs uppercase tracking-wider text-ink/50">
                {review.name} · {review.location}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
