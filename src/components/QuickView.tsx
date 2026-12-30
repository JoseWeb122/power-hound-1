import { useEffect, useMemo, useRef, useState } from "react";
import { X, ExternalLink, ShoppingBag, Check, Ruler } from "lucide-react";
import { formatPrice, CATEGORY_LABEL } from "@/data/products";
import { useShop } from "@/context/ShopContext";
import { ProductImage, QtyStepper, Swatch } from "@/components/ui";
import { brand } from "@/data/brand";
import { cn } from "@/utils/cn";

export function QuickView() {
  const { quickView: product, quickViewColor, closeQuickView, addToBag, openBag } = useShop();
  const [colorIdx, setColorIdx] = useState(0);
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  // Reset state per product.
  useEffect(() => {
    if (!product) return;
    const idx = quickViewColor ? Math.max(0, product.colors.findIndex((c) => c.name === quickViewColor)) : 0;
    setColorIdx(idx);
    setSize("");
    setQty(1);
    setError(null);
    setDetailsOpen(false);
    const t = window.setTimeout(() => closeBtn.current?.focus(), 50);
    return () => window.clearTimeout(t);
  }, [product, quickViewColor]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeQuickView();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [product, closeQuickView]);

  const color = useMemo(() => product?.colors[colorIdx] ?? product?.colors[0], [product, colorIdx]);

  if (!product || !color) return null;

  const categoryLabel = product.category === "tees" ? "T-Shirt" : CATEGORY_LABEL[product.category];

  const submit = () => {
    if (!size) {
      setError("Please choose a size first.");
      return;
    }
    addToBag(product, color.name, size, qty);
    closeQuickView();
    openBag();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-labelledby="qv-title">
      <button type="button" aria-label="Close quick view" onClick={closeQuickView} className="anim-fade absolute inset-0 bg-ink-950/60 backdrop-blur-[2px]" />
      <div
        ref={panel}
        className="anim-rise relative flex max-h-[92svh] w-full max-w-5xl flex-col overflow-hidden rounded-t-[12px] bg-white shadow-lift sm:rounded-[12px] lg:flex-row"
      >
        <button
          ref={closeBtn}
          type="button"
          onClick={closeQuickView}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/90 text-ink shadow-card transition-colors hover:bg-ink hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Image */}
        <div className="tile-noise relative shrink-0 lg:w-[48%]">
          <div className="relative aspect-[4/4.2] w-full sm:aspect-[4/3.6] lg:aspect-auto lg:h-full lg:min-h-[640px]">
            <ProductImage
              key={color.image}
              src={color.image}
              alt={`${product.name}, ${color.name}`}
              hex={color.hex}
              loading="eager"
              className="merch anim-fade absolute inset-0 h-full w-full object-contain p-6 lg:p-10"
            />
          </div>
          <div className="pointer-events-none absolute left-5 top-5 flex gap-1.5">
            <span className="rounded-full bg-white/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-ink">{categoryLabel}</span>
            {product.collection === "Bruce the King" && (
              <span className="rounded-full bg-ink px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white">Bruce the King{product.designNo ? ` · No. ${product.designNo}` : ""}</span>
            )}
          </div>
        </div>

        {/* Details */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 lg:p-10">
          <p className="eyebrow text-ember">{product.collection}</p>
          <h2 id="qv-title" className="display mt-3 text-[clamp(1.9rem,3.2vw,2.6rem)] text-ink">
            {product.name}
          </h2>
          <p className="mt-2 text-[20px] font-semibold tabular-nums text-ink">
            {formatPrice(product.price)} <span className="text-[12px] font-medium text-slate">USD</span>
          </p>
          {product.tagline && <p className="mt-3 font-serif text-[1.25rem] italic leading-snug text-slate">{product.tagline}</p>}

          {/* Color */}
          <div className="mt-7">
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-bold uppercase tracking-[0.16em] text-ink">Color</span>
              <span className="text-slate" aria-live="polite">
                {color.name}
              </span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1" role="group" aria-label="Color">
              {product.colors.map((c, i) => (
                <Swatch key={c.name} hex={c.hex} name={c.name} active={i === colorIdx} onClick={() => setColorIdx(i)} />
              ))}
            </div>
          </div>

          {/* Size */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-bold uppercase tracking-[0.16em] text-ink">Size</span>
              <span className="inline-flex items-center gap-1.5 text-slate">
                <Ruler className="h-3.5 w-3.5" /> Unisex sizing
              </span>
            </div>
            <div className="mt-2 grid grid-cols-4 gap-2 sm:grid-cols-8 lg:grid-cols-4 xl:grid-cols-8" role="group" aria-label="Size">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={size === s}
                  onClick={() => {
                    setSize(s);
                    setError(null);
                  }}
                  className={cn(
                    "min-h-11 rounded-[3px] border text-[13px] font-semibold transition-colors",
                    size === s ? "border-ink bg-ink text-white" : "border-line text-ink hover:border-ink",
                    error && !size && "border-ember/60"
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
            {error && (
              <p role="alert" className="mt-2 text-[12px] font-semibold text-ember">
                {error}
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="mt-7 flex items-stretch gap-3">
            <QtyStepper value={qty} onChange={setQty} />
            <button type="button" onClick={submit} className="btn btn-ember flex-1">
              Add to bag <ShoppingBag className="h-4 w-4" />
            </button>
          </div>

          <ul className="mt-6 grid gap-2 text-[12.5px] text-slate sm:grid-cols-2">
            <li className="inline-flex items-center gap-2">
              <Check className="h-3.5 w-3.5 text-ember" /> {brand.fulfilment.madeToOrder}
            </li>
            <li className="inline-flex items-center gap-2">
              <Check className="h-3.5 w-3.5 text-ember" /> Ships in 7–10 days
            </li>
          </ul>

          {/* Details */}
          <div className="mt-7 border-t border-line">
            <button
              type="button"
              onClick={() => setDetailsOpen((v) => !v)}
              aria-expanded={detailsOpen}
              className="flex w-full items-center justify-between py-4 text-left text-[12px] font-bold uppercase tracking-[0.16em] text-ink"
            >
              Fabric & details
              <span className={cn("text-[18px] leading-none transition-transform duration-300", detailsOpen && "rotate-45")}>+</span>
            </button>
            <div className={cn("grid transition-[grid-template-rows] duration-400", detailsOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")} style={{ transitionTimingFunction: "var(--ease-expo)" }}>
              <div className="overflow-hidden">
                <p className="text-[13px] font-semibold text-ink">{product.blank}</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 pb-4 text-[13px] leading-relaxed text-slate">
                  {product.description.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                  <li>Available in {product.colors.length} colorway{product.colors.length === 1 ? "" : "s"}.</li>
                </ul>
              </div>
            </div>
          </div>

          <a
            href={product.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-2 text-[12px] font-semibold text-ink underline-offset-4 hover:underline"
          >
            View original listing <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
