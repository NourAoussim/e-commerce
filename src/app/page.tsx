import Link from "next/link";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function HomePage() {
  const featured = products.slice(0, 4);

  return (
    <div className="space-y-16">
      <section className="text-center">
        <h1 className="font-display text-4xl font-bold tracking-tight text-ink-950 sm:text-5xl md:text-6xl">
          Thoughtful goods for
          <br />
          <span className="text-brand-600">everyday life</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-ink-600">
          Curated home, style, and essentials. Simple design, honest quality.
        </p>
        <Link
          href="/products"
          className="mt-8 inline-block rounded-full bg-ink-950 px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-ink-800"
        >
          Shop all
        </Link>
      </section>

      <section>
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-semibold text-ink-950">
            Featured
          </h2>
          <Link
            href="/products"
            className="text-sm font-medium text-brand-600 hover:underline"
          >
            View all
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
