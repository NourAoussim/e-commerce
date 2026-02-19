"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [placed, setPlaced] = useState(false);
  const [loading, setLoading] = useState(false);

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    clearCart();
    setPlaced(true);
    setLoading(false);
  };

  if (items.length === 0 && !placed) {
    return (
      <div className="py-16 text-center">
        <h1 className="font-display text-2xl font-bold text-ink-950">
          Nothing to checkout
        </h1>
        <Link
          href="/products"
          className="mt-6 inline-block text-brand-600 hover:underline"
        >
          Shop products
        </Link>
      </div>
    );
  }

  if (placed) {
    return (
      <div className="py-16 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
          <svg
            className="h-8 w-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h1 className="mt-6 font-display text-2xl font-bold text-ink-950">
          Order placed
        </h1>
        <p className="mt-2 text-ink-600">
          Thank you. We&apos;ll send a confirmation to your email.
        </p>
        <Link
          href="/products"
          className="mt-8 inline-block rounded-full bg-ink-950 px-6 py-3 text-sm font-semibold text-white hover:bg-ink-800"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-ink-950">
        Checkout
      </h1>

      <form onSubmit={handlePlaceOrder} className="mt-10 flex flex-col gap-10 lg:flex-row lg:gap-16">
        <div className="flex-1 space-y-6">
          <section>
            <h2 className="font-display text-lg font-semibold text-ink-950">
              Contact
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <input
                type="email"
                placeholder="Email"
                required
                className="rounded-lg border border-ink-300 bg-white px-4 py-3 text-ink-950 placeholder:text-ink-400"
              />
              <input
                type="tel"
                placeholder="Phone"
                className="rounded-lg border border-ink-300 bg-white px-4 py-3 text-ink-950 placeholder:text-ink-400"
              />
            </div>
          </section>
          <section>
            <h2 className="font-display text-lg font-semibold text-ink-950">
              Shipping address
            </h2>
            <div className="mt-4 space-y-4">
              <input
                type="text"
                placeholder="Full name"
                required
                className="w-full rounded-lg border border-ink-300 bg-white px-4 py-3 text-ink-950 placeholder:text-ink-400"
              />
              <input
                type="text"
                placeholder="Address"
                required
                className="w-full rounded-lg border border-ink-300 bg-white px-4 py-3 text-ink-950 placeholder:text-ink-400"
              />
              <div className="grid gap-4 sm:grid-cols-3">
                <input
                  type="text"
                  placeholder="City"
                  required
                  className="rounded-lg border border-ink-300 bg-white px-4 py-3 text-ink-950 placeholder:text-ink-400"
                />
                <input
                  type="text"
                  placeholder="State / Province"
                  className="rounded-lg border border-ink-300 bg-white px-4 py-3 text-ink-950 placeholder:text-ink-400"
                />
                <input
                  type="text"
                  placeholder="ZIP / Postal code"
                  required
                  className="rounded-lg border border-ink-300 bg-white px-4 py-3 text-ink-950 placeholder:text-ink-400"
                />
              </div>
            </div>
          </section>
        </div>

        <div className="lg:w-96">
          <div className="sticky top-24 rounded-2xl border border-ink-200/80 bg-white p-6">
            <h2 className="font-display text-lg font-semibold text-ink-950">
              Order summary
            </h2>
            <ul className="mt-4 max-h-48 space-y-2 overflow-y-auto">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex justify-between text-sm text-ink-600"
                >
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 border-t border-ink-200 pt-4">
              <div className="flex justify-between font-semibold text-ink-950">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="mt-6 w-full rounded-full bg-ink-950 py-3.5 text-sm font-semibold text-white transition hover:bg-ink-800 disabled:opacity-70"
            >
              {loading ? "Placing order…" : "Place order"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
