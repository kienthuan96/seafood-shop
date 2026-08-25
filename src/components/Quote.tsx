import { siteConfig } from "@/lib/site-config";

export default function Quote() {
  return (
    <section className="bg-brand-cream">
      <div className="mx-auto max-w-3xl px-6 py-16 text-center sm:py-20">
        <span className="font-script text-4xl text-brand-rust">“</span>
        <p className="text-lg leading-relaxed text-brand-slate sm:text-xl">
          {siteConfig.quote}
        </p>
        <p className="mt-4 text-sm font-semibold tracking-[0.2em] text-brand-rust uppercase">
          {siteConfig.shopName}
        </p>
      </div>
    </section>
  );
}
