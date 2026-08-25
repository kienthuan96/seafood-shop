import { siteConfig } from "@/lib/site-config";

export default function Footer() {
  const items = [
    { icon: "📍", label: "Địa chỉ", value: siteConfig.address },
    { icon: "📞", label: "Điện thoại", value: siteConfig.phone },
    { icon: "✉️", label: "Email liên hệ", value: siteConfig.email },
  ];

  return (
    <footer className="mt-auto bg-brand-navy-dark">
      <div className="mx-auto max-w-5xl px-6 py-10">
        <p className="mb-6 text-lg font-bold text-white">
          {siteConfig.shopName}
        </p>

        <div className="grid gap-6 sm:grid-cols-3">
          {items.map((item) => (
            <div key={item.label} className="flex items-start gap-3">
              <span className="text-xl" aria-hidden>
                {item.icon}
              </span>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-brand-gold">
                  {item.label}
                </p>
                <p className="text-sm text-white/70">{item.value}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 border-t border-white/10 pt-6 text-sm text-white/50">
          Giờ mở cửa: {siteConfig.workingHours}
        </p>
      </div>
    </footer>
  );
}
