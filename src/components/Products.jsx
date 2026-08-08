import products from "../data/products.js";
import ProductCard from "./ProductCard.jsx";

export default function Products() {
  return (
    <section id="products" className="bg-stone/50">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="text-center">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-tortoise">
            The Collection
          </p>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl font-medium tracking-tight">
            Frames &amp; accessories, ready to ship.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
