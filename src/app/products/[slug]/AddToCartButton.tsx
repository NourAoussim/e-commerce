"use client";

import { useCart } from "@/context/CartContext";
import { Product } from "@/types/product";

interface Props {
  product: Product;
}

export default function AddToCartButton({ product }: Props) {
  const { addItem } = useCart();

  return (
    <button
      type="button"
      onClick={() => addItem(product)}
      disabled={!product.inStock}
      className="rounded-full bg-ink-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-ink-800 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {product.inStock ? "Add to cart" : "Out of stock"}
    </button>
  );
}
