import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const imageUrl =
    product.image.startsWith("http") || product.image.startsWith("//")
      ? product.image
      : `https://picsum.photos/seed/${product.id}/400/400`;

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block overflow-hidden rounded-2xl border border-ink-200/80 bg-white shadow-sm transition hover:border-ink-300 hover:shadow-md"
    >
      <div className="relative aspect-square overflow-hidden bg-ink-100">
        <Image
          src={imageUrl}
          alt={product.name}
          fill
          className="object-cover transition duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          unoptimized={imageUrl.includes("picsum")}
        />
        {!product.inStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/80">
            <span className="rounded-full bg-ink-800 px-3 py-1 text-sm font-medium text-white">
              Out of stock
            </span>
          </div>
        )}
      </div>
      <div className="p-4">
        <p className="text-xs font-medium uppercase tracking-wider text-ink-500">
          {product.category}
        </p>
        <h3 className="mt-1 font-semibold text-ink-950 group-hover:text-brand-600">
          {product.name}
        </h3>
        <p className="mt-2 text-lg font-semibold text-ink-900">
          ${product.price.toFixed(2)}
        </p>
      </div>
    </Link>
  );
}
