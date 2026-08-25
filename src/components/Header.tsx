import Link from "next/link";
import ZaloButton from "@/components/ZaloButton";
import { siteConfig } from "@/lib/site-config";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-white/10 bg-brand-navy-dark">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-rust text-xl text-white">
            🦑
          </span>
          <span className="text-lg font-bold tracking-tight text-white">
            {siteConfig.shopName}
          </span>
        </Link>
        <div className="hidden sm:block">
          <ZaloButton
            variant="outline"
            label="Liên hệ Zalo"
            className="px-5 py-2 text-sm"
          />
        </div>
      </div>
    </header>
  );
}
