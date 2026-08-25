import { siteConfig, telLink, zaloLink } from "@/lib/site-config";

export default function FloatingContact() {
  return (
    <div className="fixed bottom-6 right-4 z-20 flex flex-col gap-3 sm:right-6">
      <a
        href={telLink()}
        aria-label={`Gọi điện ${siteConfig.phone}`}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-xl text-white shadow-lg transition-transform hover:scale-105"
      >
        📞
      </a>
      <a
        href={zaloLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Liên hệ qua Zalo"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-600 text-xl text-white shadow-lg transition-transform hover:scale-105"
      >
        💬
      </a>
    </div>
  );
}
