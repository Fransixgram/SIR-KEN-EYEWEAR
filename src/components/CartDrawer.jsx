import { useState } from "react";
import { Minus, Plus, Trash2, X, MessageCircle, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";
import { formatNaira } from "../utils/format.js";
import { WHATSAPP_NUMBER } from "../data/config.js";

const initialForm = {
  fullName: "",
  phone: "",
  address: "",
};

function validate(values) {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Full name is required.";
  }

  if (!values.phone.trim()) {
    errors.phone = "Phone number is required.";
  } else if (!/^[0-9+\s()-]{7,}$/.test(values.phone.trim())) {
    errors.phone = "Enter a valid phone number.";
  }

  if (!values.address.trim()) {
    errors.address = "Delivery address is required.";
  }

  return errors;
}

function buildWhatsappMessage({ values, items, subtotal }) {
  const lines = items.flatMap((item) => [
    `• ${item.name} ×${item.quantity} — ${formatNaira(
      item.price * item.quantity
    )}`,
    `  Product image: ${item.image}`,
  ]);
  const message = [
    "Hello, I'd like to place an order.",
    "",
    "Customer:",
    values.fullName.trim(),
    "",
    "Phone:",
    values.phone.trim(),
    "",
    "Delivery Address:",
    values.address.trim(),
    "",
    "Order:",
    ...lines,
    "",
    "Grand Total:",
    formatNaira(subtotal),
    "",
    "Please confirm my order.",
    "Thank you.",
  ].join("\n");

  return message;
}

export default function CartDrawer() {
  const {
    items,
    incrementItem,
    decrementItem,
    removeItem,
    clearCart,
    isCartOpen,
    closeCart,
    totalItems,
    subtotal,
  } = useCart();

  const [values, setValues] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [cartError, setCartError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function handleCheckout(e) {
    e.preventDefault();
    setCartError("");

    if (items.length === 0) {
      setCartError("Your cart is empty. Add a product before checking out.");
      return;
    }

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const message = buildWhatsappMessage({ values, items, subtotal });
    const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappLink, "_blank", "noopener,noreferrer");

    clearCart();
    setValues(initialForm);
    closeCart();
  }

  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden={!isCartOpen}
        onClick={closeCart}
        className={`fixed inset-0 z-[60] bg-ink/50 transition-opacity duration-300 ${
          isCartOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Drawer panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className={`fixed inset-y-0 right-0 z-[70] flex w-full max-w-md flex-col bg-bone shadow-2xl transition-transform duration-300 ease-out ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <h2 className="font-display text-lg font-medium">
            Your Cart
            {totalItems > 0 && (
              <span className="ml-2 font-mono text-xs text-ink/50">
                ({totalItems} {totalItems === 1 ? "item" : "items"})
              </span>
            )}
          </h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="rounded-full p-1.5 text-ink/60 transition-colors hover:bg-stone hover:text-ink"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-ink/50">
              <ShoppingBag size={36} className="mb-3 text-ink/30" />
              <p className="text-sm">Your cart is empty.</p>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li key={item.id} className="flex gap-3">
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-stone">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-medium leading-snug">
                        {item.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name} from cart`}
                        className="shrink-0 text-ink/40 transition-colors hover:text-red-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <p className="mt-1 font-mono text-sm text-tortoise-deep">
                      {formatNaira(item.price)}
                    </p>

                    <div className="mt-2 flex items-center gap-3">
                      <div className="flex items-center rounded-full border border-line">
                        <button
                          type="button"
                          onClick={() => decrementItem(item.id)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="p-1.5 text-ink/70 transition-colors hover:text-tortoise"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="min-w-[1.5rem] text-center font-mono text-sm">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => incrementItem(item.id)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="p-1.5 text-ink/70 transition-colors hover:text-tortoise"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <span className="font-mono text-xs text-ink/50">
                        {formatNaira(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-line px-6 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-ink/60">Subtotal</span>
              <span className="font-mono text-base font-medium">
                {formatNaira(subtotal)}
              </span>
            </div>

            <button
              type="button"
              onClick={clearCart}
              className="mt-2 text-xs text-ink/40 underline-offset-2 transition-colors hover:text-red-600 hover:underline"
            >
              Clear cart
            </button>

            <form
              noValidate
              onSubmit={handleCheckout}
              className="mt-4 grid grid-cols-1 gap-3"
            >
              <div>
                <label
                  htmlFor="cart-fullName"
                  className="mb-1.5 block text-sm font-medium"
                >
                  Full Name<span className="text-tortoise"> *</span>
                </label>
                <input
                  id="cart-fullName"
                  name="fullName"
                  type="text"
                  value={values.fullName}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={
                    errors.fullName ? "cart-fullName-error" : undefined
                  }
                  className="w-full rounded-xl border border-line bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-tortoise"
                />
                {errors.fullName && (
                  <p
                    id="cart-fullName-error"
                    className="mt-1.5 text-xs text-red-600"
                  >
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="cart-phone"
                  className="mb-1.5 block text-sm font-medium"
                >
                  Phone Number<span className="text-tortoise"> *</span>
                </label>
                <input
                  id="cart-phone"
                  name="phone"
                  type="tel"
                  value={values.phone}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={
                    errors.phone ? "cart-phone-error" : undefined
                  }
                  className="w-full rounded-xl border border-line bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-tortoise"
                />
                {errors.phone && (
                  <p id="cart-phone-error" className="mt-1.5 text-xs text-red-600">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="cart-address"
                  className="mb-1.5 block text-sm font-medium"
                >
                  Delivery Address<span className="text-tortoise"> *</span>
                </label>
                <textarea
                  id="cart-address"
                  name="address"
                  rows={2}
                  value={values.address}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.address)}
                  aria-describedby={
                    errors.address ? "cart-address-error" : undefined
                  }
                  className="w-full rounded-xl border border-line bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-tortoise"
                />
                {errors.address && (
                  <p
                    id="cart-address-error"
                    className="mt-1.5 text-xs text-red-600"
                  >
                    {errors.address}
                  </p>
                )}
              </div>

              {cartError && (
                <p className="text-xs text-red-600">{cartError}</p>
              )}

              <button
                type="submit"
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-bone transition-colors duration-300 hover:bg-tortoise hover:text-ink"
              >
                <MessageCircle size={16} />
                Checkout via WhatsApp
              </button>
              <p className="text-center text-xs text-ink/40">
                Pay on delivery. We'll confirm your order on WhatsApp.
              </p>
            </form>
          </div>
        )}
      </aside>
    </>
  );
}
