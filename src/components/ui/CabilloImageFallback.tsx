import { SITE_INFO } from "@/data/site";

export function CabilloImageFallback({ label }: { label?: string }) {
  return (
    <div
      role="img"
      aria-label={label ?? SITE_INFO.fullBrandTitle}
      className="flex h-full w-full flex-col items-center justify-center bg-brand-maroon p-4 text-center text-brand-cream select-none"
    >
      <div className="flex h-full w-full flex-col items-center justify-center border border-brand-cream/25 px-3 py-4">
        <span className="font-display text-lg font-extrabold tracking-[-0.03em] text-brand-cream sm:text-xl">
          {SITE_INFO.brandName}
        </span>
        <span className="mt-1 font-sans text-[9px] font-medium tracking-[0.22em] text-brand-champagne uppercase">
          {SITE_INFO.tagline}
        </span>
        <span className="cabillo-hindi mt-2 text-xs text-brand-cream/80">
          {SITE_INFO.hindiName}
        </span>
      </div>
    </div>
  );
}
