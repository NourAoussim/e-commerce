import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export const metadata = {
  title: "Shop — Mercado",
  description: "Browse our full collection of products.",
};

export default function ProductsPage() {
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-ink-950">Shop</h1>
      <p className="mt-2 text-ink-600">
        {products.length} products
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
