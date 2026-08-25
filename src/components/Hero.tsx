import ZaloButton from "@/components/ZaloButton";
import { siteConfig } from "@/lib/site-config";

const floatingItems = [
  { emoji: "🦑", size: "text-7xl", pos: "left-6 top-6" },
  { emoji: "🦐", size: "text-6xl", pos: "right-10 top-24" },
  { emoji: "🐚", size: "text-5xl", pos: "left-24 top-52" },
  { emoji: "🦀", size: "text-6xl", pos: "right-4 bottom-16" },
  { emoji: "🐟", size: "text-5xl", pos: "left-4 bottom-4" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-navy-dark text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(60% 50% at 78% 15%, rgba(217,182,103,0.18), transparent 60%), radial-gradient(45% 45% at 90% 80%, rgba(192,67,56,0.18), transparent 60%)",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-6 py-16 lg:grid-cols-2 lg:items-center lg:py-24">
        <div className="relative z-10 rounded-2xl border border-white/10 bg-brand-navy-dark/70 p-8 shadow-xl backdrop-blur-sm sm:p-10">
          <div className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-brand-rust uppercase">
            <span className="h-px w-8 bg-brand-rust" />
            {siteConfig.heroEyebrow}
          </div>

          <h1 className="text-3xl font-light tracking-tight text-brand-rust-bright sm:text-4xl">
            {siteConfig.shopName}
          </h1>

          <p className="font-script mt-3 text-2xl text-white/90 sm:text-3xl">
            {siteConfig.scriptTagline}
          </p>

          <p className="mt-5 max-w-md text-white/70">
            {siteConfig.heroDescription}
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="#san-pham"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-rust px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-brand-rust-bright"
            >
              Xem sản phẩm →
            </a>
            <ZaloButton variant="outline" />
          </div>
        </div>

        <div className="relative hidden min-h-[380px] lg:block">
          {floatingItems.map((item) => (
            <span
              key={item.emoji}
              aria-hidden
              className={`absolute ${item.pos} ${item.size} flex h-32 w-32 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-sm`}
            >
              {item.emoji}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
