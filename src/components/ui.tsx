import { useState, type ImgHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/utils/cn";

/* ── Brand mark: peaks + rising sun, echoing the Powder Hound crest ── */
export function BrandMark({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <svg viewBox="0 0 64 44" aria-hidden="true" className={cn("h-8 w-auto", className)}>
      <circle cx="44" cy="15" r="10" fill="#ff571c" />
      <path d="M2 40 22 8l9 14 5-6 12 18 2 6H0z" fill={light ? "#ffffff" : "#0f1722"} />
      <path d="M22 8l5 8-3 1-2-3-3 5-3-1z" fill={light ? "#0f1722" : "#ffffff"} opacity=".9" />
    </svg>
  );
}

export function Wordmark({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <BrandMark light={light} className="h-7" />
      <span className={cn("display text-[20px] leading-none tracking-[0.04em]", light ? "text-white" : "text-ink")}>
        Powder Hound
      </span>
    </span>
  );
}

/* ── Section heading ── */
export function SectionHeading({
  eyebrow,
  title,
  copy,
  align = "left",
  light = false,
  action,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  copy?: string;
  align?: "left" | "center";
  light?: boolean;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5 md:flex-row md:items-end md:justify-between",
        align === "center" && "md:flex-col md:items-center md:text-center",
        className
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        <p data-reveal className={cn("eyebrow", light ? "text-ember" : "text-ember")}>
          {eyebrow}
        </p>
        <h2
          data-reveal
          className={cn("display mt-4 text-[clamp(2.4rem,5.2vw,4.5rem)] text-balance", light ? "text-white" : "text-ink")}
        >
          {title}
        </h2>
        {copy && (
          <p data-reveal className={cn("mt-4 max-w-xl text-[15px] leading-relaxed", light ? "text-white/70" : "text-slate")}>
            {copy}
          </p>
        )}
      </div>
      {action && <div data-reveal>{action}</div>}
    </div>
  );
}

/* ── Product image with graceful fallback (CDN-hosted studio shots) ── */
export function ProductImage({
  src,
  alt,
  hex = "#1d1e21",
  className,
  ...rest
}: ImgHTMLAttributes<HTMLImageElement> & { hex?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) {
    return (
      <svg viewBox="0 0 500 500" role="img" aria-label={alt} className={cn("h-full w-full", className)}>
        <path
          d="M191 46Q245 64 309 46L406 84Q417 89 424 112L487 225L403 270L368 209L374 483Q248 499 126 483L132 209L97 270L13 225L76 109Q83 90 94 84Z"
          fill={hex}
        />
        <path d="M191 46Q252 65 309 46Q296 97 250 97Q205 97 191 46Z" fill="#000" opacity=".25" />
      </svg>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
}

/* ── Color swatch dot ── */
export function Swatch({
  hex,
  name,
  active,
  onClick,
  size = "md",
}: {
  hex: string;
  name: string;
  active?: boolean;
  onClick?: () => void;
  size?: "sm" | "md";
}) {
  const light = isLight(hex);
  return (
    <button
      type="button"
      title={name}
      aria-label={name}
      aria-pressed={!!active}
      onClick={onClick}
      className={cn(
        "relative grid shrink-0 place-items-center rounded-full transition-transform duration-200",
        size === "sm" ? "h-6 w-6" : "h-9 w-9",
        active ? "scale-100" : "hover:scale-110"
      )}
    >
      <span
        className={cn(
          "absolute inset-0 rounded-full border transition-colors",
          active ? "border-ink" : "border-transparent",
          light && !active && "border-line"
        )}
      />
      <span
        className={cn("rounded-full", size === "sm" ? "h-4 w-4" : "h-6 w-6", light && "ring-1 ring-inset ring-black/10")}
        style={{ background: hex }}
      />
    </button>
  );
}

export function isLight(hex: string) {
  const h = hex.replace("#", "");
  if (h.length < 6) return false;
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 180;
}

/* ── Quantity stepper ── */
export function QtyStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  small = false,
  label = "Quantity",
}: {
  value: number;
  onChange: (n: number) => void;
  min?: number;
  max?: number;
  small?: boolean;
  label?: string;
}) {
  const btn = cn("grid place-items-center text-[16px] font-medium transition-colors hover:bg-snow disabled:opacity-30", small ? "h-9 w-9" : "h-12 w-12");
  return (
    <div className={cn("inline-flex items-stretch rounded-[3px] border border-line bg-white", small ? "h-9" : "h-12")} role="group" aria-label={label}>
      <button type="button" className={btn} aria-label="Decrease quantity" onClick={() => onChange(value - 1)} disabled={value <= min}>
        −
      </button>
      <span className={cn("grid place-items-center tabular-nums font-semibold", small ? "w-8 text-[13px]" : "w-10 text-[14px]")} aria-live="polite">
        {value}
      </span>
      <button type="button" className={btn} aria-label="Increase quantity" onClick={() => onChange(value + 1)} disabled={value >= max}>
        +
      </button>
    </div>
  );
}

/* ── Toast ── */
export function Toast({ message }: { message: string | null }) {
  return (
    <div
      aria-live="polite"
      className={cn(
        "pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center px-4 transition-all duration-400",
        message ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      )}
    >
      {message && (
        <div className="pointer-events-auto flex items-center gap-3 rounded-full bg-ink px-5 py-3 text-[13px] font-medium text-white shadow-lift">
          <span className="h-2 w-2 rounded-full bg-ember" />
          {message}
        </div>
      )}
    </div>
  );
}
