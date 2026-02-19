"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal, totalItems } = useCart();

  if (items.length === 0) {
    return (
      <div className="py-16 text-center">
        <h1 className="font-display text-2xl font-bold text-ink-950">
          Your cart is empty
        </h1>
        <p className="mt-2 text-ink-600">
          Add something you like from the shop.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-block rounded-full bg-ink-950 px-6 py-3 text-sm font-semibold text-white hover:bg-ink-800"
        >
          Shop products
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-ink-950">Cart</h1>
      <p className="mt-1 text-ink-600">{totalItems} item(s)</p>

      <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:gap-16">
        <ul className="flex-1 space-y-6">
          {items.map((item) => {
            const img =
              item.image.startsWith("http") ? item.image : `https://picsum.photos/seed/${item.id}/200/200`;
            return (
              <li
                key={item.id}
                className="flex gap-4 rounded-xl border border-ink-200/80 bg-white p-4"
              >
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-ink-100">
                  <Image
                    src={img}
                    alt={item.name}
                    fill
                    className="object-cover"
                    unoptimized={img.includes("picsum")}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/products/${item.slug}`}
                    className="font-semibold text-ink-950 hover:underline"
                  >
                    {item.name}
                  </Link>
                  <p className="text-ink-600">${item.price.toFixed(2)} each</p>
                  <div className="mt-2 flex items-center gap-3">
                    <select
                      value={item.quantity}
                      onChange={(e) =>
                        updateQuantity(item.id, Number(e.target.value))
                      }
                      className="rounded border border-ink-300 bg-white px-2 py-1 text-sm"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="text-sm text-ink-500 hover:text-red-600"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div className="text-right font-semibold text-ink-950">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
              </li>
            );
          })}
        </ul>

        <div className="lg:w-80">
          <div className="sticky top-24 rounded-2xl border border-ink-200/80 bg-white p-6">
            <h2 className="font-display text-lg font-semibold text-ink-950">
              Summary
            </h2>
            <div className="mt-4 flex justify-between text-ink-600">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <p className="mt-2 text-xs text-ink-500">
              Shipping and tax calculated at checkout.
            </p>
            <Link
              href="/checkout"
              className="mt-6 block w-full rounded-full bg-ink-950 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-ink-800"
            >
              Proceed to checkout
            </Link>
            <Link
              href="/products"
              className="mt-3 block text-center text-sm text-ink-600 hover:underline"
            >
              Continue shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
