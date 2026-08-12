import { useState } from "react";
import { MessageCircle, ShoppingBag, Check } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";
import { formatNaira } from "../utils/format.js";
import { WHATSAPP_NUMBER } from "../data/config.js";

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  function handleAddToCart() {
    addItem(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  }

  const message = encodeURIComponent(
  `Hi Sir Ken Eyewear, I'd like to order the "${product.name}" (${formatNaira(
    product.price
  )}). Is it available?

Product image:
${product.image}`
);
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/5">
      <div className="relative aspect-square overflow-hidden bg-stone">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-ink/85 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-bone">
          {product.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-medium">{product.name}</h3>
        <p className="mt-1 flex-1 text-sm text-ink/60">{product.description}</p>

        <div className="mt-4 flex items-center justify-between">
          <span className="font-mono text-base font-medium text-tortoise-deep">
            {formatNaira(product.price)}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleAddToCart}
            aria-label={`Add ${product.name} to cart`}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-ink px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-300 hover:bg-ink hover:text-bone"
          >
            {justAdded ? <Check size={16} /> : <ShoppingBag size={16} />}
            {justAdded ? "Added" : "Add to Cart"}
          </button>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Order ${product.name} on WhatsApp`}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-medium text-bone transition-colors duration-300 hover:bg-tortoise hover:text-ink"
          >
            <MessageCircle size={16} />
            Order
          </a>
        </div>
      </div>
    </article>
  );
}
