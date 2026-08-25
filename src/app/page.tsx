import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ProductCard from "@/components/ProductCard";
import Quote from "@/components/Quote";
import Footer from "@/components/Footer";
import { products } from "@/lib/products";

export default function Home() {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Header />
      <Hero />
      <About />

      <section id="san-pham" className="bg-brand-cream/40">
        <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
          <p className="text-xs font-semibold tracking-[0.2em] text-brand-rust uppercase">
            Thực đơn
          </p>
          <h2 className="mt-3 text-2xl font-bold text-brand-slate sm:text-3xl">
            Các sản phẩm
          </h2>
          <span className="mt-4 block h-0.5 w-14 bg-brand-rust" />

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <Quote />
      <Footer />
    </div>
  );
}
