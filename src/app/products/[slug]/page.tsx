import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getProductBySlug } from "@/data/products";
import AddToCartButton from "./AddToCartButton";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product — Mercado" };
  return {
    title: `${product.name} — Mercado`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const imageUrl = product.image.startsWith("http")
    ? product.image
    : `https://picsum.photos/seed/${product.id}/600/600`;

  return (
    <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">
      <div className="relative aspect-square shrink-0 overflow-hidden rounded-2xl bg-ink-100 lg:w-1/2">
        <Image
          src={imageUrl}
          alt={product.name}
          fill
          className="object-cover"
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          unoptimized={imageUrl.includes("picsum")}
        />
      </div>
      <div className="flex flex-col lg:w-1/2">
        <p className="text-sm font-medium uppercase tracking-wider text-ink-500">
          {product.category}
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-ink-950 sm:text-4xl">
          {product.name}
        </h1>
        <p className="mt-4 text-2xl font-semibold text-ink-900">
          ${product.price.toFixed(2)}
        </p>
        <p className="mt-6 text-ink-600">{product.description}</p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <AddToCartButton product={product} />
          <Link
            href="/products"
            className="rounded-full border border-ink-300 bg-white px-6 py-3 text-sm font-medium text-ink-800 transition hover:bg-ink-50"
          >
            Continue shopping
          </Link>
        </div>
        {!product.inStock && (
          <p className="mt-4 text-sm text-amber-700">Currently out of stock.</p>
        )}
      </div>
    </div>
  );
}
