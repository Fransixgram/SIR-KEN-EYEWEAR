import { ArrowDown } from "lucide-react";
import heroImage from "../data/images/hero.jpg";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-ink text-bone min-h-[92vh] flex items-center"
    >
        {/* Blurred background photo */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-110 blur-sm"
        style={{ backgroundImage: `url(${heroImage})` }}
        aria-hidden="true"
      ></div>
          {/* Dark overlay so text stays readable over the photo */}
      <div className="absolute inset-0 bg-ink/75" aria-hidden="true"></div>
      {/* Decorative lens-frame rings — the page's signature motif */}
      <svg
        className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] opacity-20 md:opacity-30"
        viewBox="0 0 400 200"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="90" stroke="#B4772C" strokeWidth="2" />
        <circle cx="260" cy="100" r="90" stroke="#B4772C" strokeWidth="2" />
        <line x1="190" y1="100" x2="170" y2="100" stroke="#B4772C" strokeWidth="2" />
      </svg>

      <div className="relative mx-auto max-w-6xl px-6 py-28 md:py-36 text-center">
        <p
          className="animate-focus-in font-mono text-xs tracking-[0.3em] uppercase text-tortoise"
        >
          Est. Nigeria · Eyewear &amp; Accessories
        </p>

        <h1
          className="animate-focus-in animate-delay-1 mt-6 font-display text-5xl sm:text-6xl md:text-7xl font-medium leading-[1.05] tracking-tight"
        >
          SIR KEN
          <span className="block italic text-tortoise">Eyewear</span>
        </h1>

        <p
          className="animate-focus-in animate-delay-2 mx-auto mt-6 max-w-xl text-base sm:text-lg text-bone/80"
        >
          Premium Glasses &amp; Accessories Delivered to Your Doorstep.
        </p>

        <div className="animate-rise-in animate-delay-3 mt-10 flex justify-center">
          <a
            href="#products"
            className="group inline-flex items-center gap-2 rounded-full bg-tortoise px-8 py-4 font-medium text-ink transition-all duration-300 hover:bg-bone hover:text-ink hover:shadow-[0_0_0_6px_rgba(180,119,44,0.25)]"
          >
            Browse Products
            <ArrowDown
              size={18}
              className="transition-transform duration-300 group-hover:translate-y-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
