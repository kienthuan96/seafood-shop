import { siteConfig } from "@/lib/site-config";

export default function About() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <p className="text-xs font-semibold tracking-[0.2em] text-brand-rust uppercase">
          {siteConfig.aboutEyebrow}
        </p>
        <h2 className="mt-3 max-w-2xl text-2xl font-bold text-brand-slate sm:text-3xl">
          {siteConfig.aboutTitle}
        </h2>
        <span className="mt-4 block h-0.5 w-14 bg-brand-rust" />
        <p className="mt-6 max-w-2xl leading-relaxed text-zinc-600">
          {siteConfig.aboutParagraph}
        </p>

        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {siteConfig.features.map((feature) => (
            <div key={feature.title} className="flex gap-4">
              <span className="text-3xl" aria-hidden>
                {feature.icon}
              </span>
              <div>
                <h3 className="font-semibold text-brand-slate">
                  {feature.title}
                </h3>
                <p className="mt-1 text-sm text-zinc-600">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
