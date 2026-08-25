import Link from "next/link";
import { formatPrice, type Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/san-pham/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="flex h-40 items-center justify-center bg-brand-cream text-6xl">
        {product.emoji}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-semibold text-brand-slate group-hover:text-brand-rust">
          {product.name}
        </h3>
        <p className="line-clamp-2 flex-1 text-sm text-zinc-600">
          {product.shortDescription}
        </p>
        <div className="flex items-center justify-between pt-1">
          <span className="font-bold text-brand-rust">
            {formatPrice(product.price)}
          </span>
          <span className="text-xs text-zinc-500">{product.unit}</span>
        </div>
      </div>
    </Link>
  );
}
