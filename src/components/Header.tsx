"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Header() {
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-ink-200/60 bg-[var(--background)]/95 backdrop-blur supports-[backdrop-filter]:bg-[var(--background)]/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link
          href="/"
          className="font-display text-xl font-semibold tracking-tight text-ink-950"
        >
          Mercado
        </Link>
        <nav className="flex items-center gap-6">
          <Link
            href="/products"
            className="text-sm font-medium text-ink-600 transition hover:text-ink-950"
          >
            Shop
          </Link>
          <Link
            href="/cart"
            className="relative flex items-center gap-1.5 rounded-full bg-ink-100 px-3 py-2 text-sm font-medium text-ink-800 transition hover:bg-ink-200"
          >
            <span aria-hidden>Cart</span>
            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-500 text-xs font-bold text-white">
                {totalItems}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
