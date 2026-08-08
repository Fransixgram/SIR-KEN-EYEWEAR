import { MessageCircle, Mail, MapPin, Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-bone">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          <div>
            <h3 className="font-display text-xl font-medium">
              SIR KEN<span className="text-tortoise"> Eyewear</span>
            </h3>
            <p className="mt-3 text-sm text-bone/60">
              Premium glasses &amp; accessories, delivered nationwide.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-bone/50">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <MessageCircle size={16} className="text-tortoise" />
                <a
                  href="https://wa.me/2348110907898"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-tortoise transition-colors"
                >
                  +234 811 090 7898
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-tortoise" />
                <a
                  href="mailto:Emekaken369@gmail.com"
                  className="hover:text-tortoise transition-colors"
                >
                  hello@SirKenEyewear.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={16} className="text-tortoise" />
                <span>Lagos, Nigeria</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-bone/50">
              Follow
            </h4>
            <div className="mt-4 flex gap-3">
              <a
                href="https://www.instagram.com/24_time_to_time?igsh=MTV0dHQ4eG84cW1pMg=="
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-bone/15 transition-colors hover:border-tortoise hover:text-tortoise"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://www.facebook.com/share/19NEgM2EcY/"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-bone/15 transition-colors hover:border-tortoise hover:text-tortoise"
              >
                <Facebook size={18} />
              </a>
              {/* <a
                href="#"
                aria-label="Twitter"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-bone/15 transition-colors hover:border-tortoise hover:text-tortoise"
              >
                <Twitter size={18} />
              </a> */}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-bone/10 pt-6 text-center text-xs text-bone/40">
          © {year} Sir Ken Eyewear. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
