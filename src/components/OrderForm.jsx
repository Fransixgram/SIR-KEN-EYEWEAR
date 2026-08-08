import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

const initialForm = {
  fullName: "",
  phone: "",
  address: "",
  productName: "",
  notes: "",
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

  if (!values.productName.trim()) {
    errors.productName = "Let us know which product you'd like.";
  }

  return errors;
}

export default function OrderForm() {
  const [values, setValues] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      // In production, send `values` to your backend, order sheet, or API here.
      setSubmitted(true);
      setValues(initialForm);
    }
  }

  const fields = [
    { name: "fullName", label: "Full Name", type: "text", as: "input" },
    { name: "phone", label: "Phone Number", type: "tel", as: "input" },
    { name: "address", label: "Delivery Address", type: "text", as: "textarea" },
    { name: "productName", label: "Product Name", type: "text", as: "input" },
    { name: "notes", label: "Additional Notes", type: "text", as: "textarea", optional: true },
  ];

  return (
    <section id="order" className="bg-stone/50">
      <div className="mx-auto max-w-2xl px-6 py-24">
        <div className="text-center">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-tortoise">
            Place an Order
          </p>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl font-medium tracking-tight">
            Tell us what you need.
          </h2>
          <p className="mt-3 text-sm text-ink/60">
            We'll confirm your order and delivery timeline by phone or WhatsApp.
          </p>
        </div>

        {submitted && (
          <div
            role="status"
            className="mt-8 flex items-center gap-3 rounded-2xl border border-tortoise/40 bg-tortoise/10 px-5 py-4 text-sm text-tortoise-deep animate-rise-in"
          >
            <CheckCircle2 size={20} className="shrink-0" />
            <span>
              Order received! We'll reach out shortly to confirm the details.
            </span>
          </div>
        )}

        <form
          noValidate
          onSubmit={handleSubmit}
          className="mt-10 grid grid-cols-1 gap-5"
        >
          {fields.map((field) => (
            <div key={field.name}>
              <label
                htmlFor={field.name}
                className="mb-1.5 block text-sm font-medium"
              >
                {field.label}
                {!field.optional && <span className="text-tortoise"> *</span>}
              </label>

              {field.as === "textarea" ? (
                <textarea
                  id={field.name}
                  name={field.name}
                  rows={3}
                  value={values[field.name]}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors[field.name])}
                  aria-describedby={
                    errors[field.name] ? `${field.name}-error` : undefined
                  }
                  className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-tortoise"
                />
              ) : (
                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  value={values[field.name]}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors[field.name])}
                  aria-describedby={
                    errors[field.name] ? `${field.name}-error` : undefined
                  }
                  className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-tortoise"
                />
              )}

              {errors[field.name] && (
                <p
                  id={`${field.name}-error`}
                  className="mt-1.5 text-xs text-red-600"
                >
                  {errors[field.name]}
                </p>
              )}
            </div>
          ))}

          <button
            type="submit"
            className="mt-2 rounded-full bg-ink px-8 py-4 font-medium text-bone transition-colors duration-300 hover:bg-tortoise hover:text-ink"
          >
            Submit Order
          </button>
        </form>
      </div>
    </section>
  );
}
