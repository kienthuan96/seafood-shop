import { zaloLink } from "@/lib/site-config";

const variantClasses = {
  primary: "bg-brand-rust text-white hover:bg-brand-rust-bright",
  outline:
    "border border-brand-gold/70 text-brand-cream hover:bg-white/5",
};

export default function ZaloButton({
  label = "Liên hệ đặt hàng qua Zalo",
  variant = "primary",
  className = "",
}: {
  label?: string;
  variant?: keyof typeof variantClasses;
  className?: string;
}) {
  return (
    <a
      href={zaloLink()}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold shadow-sm transition-colors ${variantClasses[variant]} ${className}`}
    >
      <span aria-hidden>💬</span>
      {label}
    </a>
  );
}
