import { BadgeCheck } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="bg-bone">
      <div className="mx-auto max-w-4xl px-6 py-24 text-center">
        <p className="font-mono text-xs tracking-[0.3em] uppercase text-tortoise">
          Who We Are
        </p>
        <h2 className="mt-4 font-display text-3xl sm:text-4xl font-medium tracking-tight">
          Eyewear made to fit your life, not the other way around.
        </h2>
        <p className="mt-6 text-base sm:text-lg leading-relaxed text-ink/70">
          Sir Ken Eyewear curates sunglasses, prescription frames, and
          everyday accessories from trusted makers, then brings them straight
          to your door — wherever you are in the country. No showroom visit,
          no guesswork, just glasses that fit.
        </p>

        <div className="mt-10 inline-flex items-center gap-3 rounded-full border border-line bg-stone px-6 py-3">
          <BadgeCheck size={20} className="shrink-0 text-tortoise" />
          <span className="font-medium text-sm sm:text-base">
            Pay on Delivery Available
          </span>
        </div>
      </div>
    </section>
  );
}
