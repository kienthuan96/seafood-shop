import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ZaloButton from "@/components/ZaloButton";
import ProductGallery from "@/components/ProductGallery";
import { formatPrice, getProductBySlug, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductDetailPage({
  params,
}: PageProps<"/san-pham/[slug]">) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Header />

      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-10">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-brand-rust hover:text-brand-rust-bright"
        >
          ← Về trang chủ
        </Link>

        <div className="grid gap-8 rounded-2xl bg-white p-6 shadow-sm sm:grid-cols-2 sm:p-10">
          <ProductGallery images={product.images} name={product.name} />

          <div className="flex flex-col">
            <h1 className="text-2xl font-bold text-brand-slate">
              {product.name}
            </h1>
            <p className="mt-2 text-2xl font-bold text-brand-rust">
              {formatPrice(product.price)}{" "}
              <span className="text-sm font-normal text-zinc-500">
                / {product.unit}
              </span>
            </p>
            <p className="mt-4 leading-relaxed text-zinc-700">
              {product.description}
            </p>

            <dl className="mt-6 space-y-2 text-sm text-zinc-600">
              <div className="flex gap-2">
                <dt className="w-32 shrink-0 font-medium text-zinc-800">
                  Thành phần
                </dt>
                <dd>{product.ingredients.join(", ")}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-32 shrink-0 font-medium text-zinc-800">
                  Khối lượng
                </dt>
                <dd>{product.weight}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-32 shrink-0 font-medium text-zinc-800">
                  Hạn sử dụng
                </dt>
                <dd>{product.shelfLife}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-32 shrink-0 font-medium text-zinc-800">
                  Xuất xứ
                </dt>
                <dd>{product.origin}</dd>
              </div>
            </dl>

            <ZaloButton className="mt-8 w-full sm:w-fit" />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
