import { useMemo, useState } from "react";
import { Plus, X } from "lucide-react";
import { CATEGORY_LABEL, formatPrice, sizeRange, type Product } from "@/data/products";
import { useShop } from "@/context/ShopContext";
import { ProductImage, Swatch } from "@/components/ui";
import { cn } from "@/utils/cn";

const MAX_SWATCHES = 6;

export function ProductCard({ product, className, eager = false }: { product: Product; className?: string; eager?: boolean }) {
  const { addToBag, openQuickView } = useShop();
  const [colorIdx, setColorIdx] = useState(0);
  const [hover, setHover] = useState(false);
  const [quickAdd, setQuickAdd] = useState(false);

  const color = product.colors[colorIdx];
  const alt = useMemo(() => (product.colors.length > 1 ? product.colors[(colorIdx + 1) % product.colors.length] : null), [product.colors, colorIdx]);
  const showAlt = hover && !!alt && !quickAdd;
  const extra = product.colors.length - MAX_SWATCHES;

  const categoryLabel = product.category === "tees" ? "T-Shirt" : CATEGORY_LABEL[product.category];

  return (
    <article
      className={cn("group flex flex-col", className)}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => {
        setHover(false);
        setQuickAdd(false);
      }}
    >
      {/* Visual */}
      <div
        className="tile-noise relative aspect-[4/5] overflow-hidden rounded-[6px] transition-[box-shadow,transform] duration-500 group-hover:-translate-y-1 group-hover:shadow-lift"
        style={{ transitionTimingFunction: "var(--ease-expo)" }}
      >
        <button
          type="button"
          onClick={() => openQuickView(product, color.name)}
          className="absolute inset-0 block h-full w-full focus-visible:outline-none"
          aria-label={`View details for ${product.name}`}
        >
          <ProductImage
            key={color.image}
            src={color.image}
            alt={`${product.name}, ${color.name}`}
            hex={color.hex}
            loading={eager ? "eager" : "lazy"}
            className={cn(
              "merch absolute inset-0 h-full w-full object-contain p-3 transition-[transform,opacity] duration-700 will-change-transform",
              "group-hover:scale-[1.06]",
              showAlt ? "opacity-0" : "opacity-100"
            )}
            style={{ transitionTimingFunction: "var(--ease-expo)" }}
          />
          {alt && (
            <ProductImage
              src={alt.image}
              alt=""
              aria-hidden="true"
              hex={alt.hex}
              loading="lazy"
              className={cn(
                "merch absolute inset-0 h-full w-full object-contain p-3 transition-[transform,opacity] duration-700 will-change-transform",
                "group-hover:scale-[1.06]",
                showAlt ? "opacity-100" : "opacity-0"
              )}
              style={{ transitionTimingFunction: "var(--ease-expo)" }}
            />
          )}
        </button>

        {/* Labels */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-white/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-ink backdrop-blur-sm">
            {categoryLabel}
          </span>
          {product.collection === "Bruce the King" && (
            <span className="rounded-full bg-ink px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white">Bruce the King</span>
          )}
        </div>

        {/* Quick add */}
        <div className="absolute inset-x-3 bottom-3">
          {quickAdd ? (
            <div className="anim-rise rounded-[4px] bg-white p-3 shadow-lift">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink">Select size · {color.name}</span>
                <button type="button" aria-label="Close quick add" className="grid h-7 w-7 place-items-center rounded-full hover:bg-snow" onClick={() => setQuickAdd(false)}>
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      addToBag(product, color.name, s);
                      setQuickAdd(false);
                    }}
                    className="min-h-9 rounded-[3px] border border-line text-[12px] font-semibold transition-colors hover:border-ink hover:bg-ink hover:text-white"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setQuickAdd(true)}
              className={cn(
                "flex w-full items-center justify-center gap-2 rounded-[4px] bg-ink/92 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-white shadow-lift backdrop-blur-sm transition-[transform,opacity,background-color] duration-500 hover:bg-ember",
                "lg:translate-y-3 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100"
              )}
              style={{ transitionTimingFunction: "var(--ease-expo)" }}
            >
              <Plus className="h-4 w-4" /> Quick add
            </button>
          )}
        </div>
      </div>

      {/* Meta */}
      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-[15px] font-semibold leading-snug text-ink">
            <button type="button" onClick={() => openQuickView(product, color.name)} className="text-left transition-colors hover:text-ember">
              {product.name}
            </button>
          </h3>
          <p className="shrink-0 text-[15px] font-semibold tabular-nums text-ink">{formatPrice(product.price)}</p>
        </div>
        <p className="mt-1 text-[12px] text-slate">
          {color.name} · {product.colors.length} color{product.colors.length === 1 ? "" : "s"} · {sizeRange(product.sizes)}
        </p>
        <div className="mt-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-0.5">
            {product.colors.slice(0, MAX_SWATCHES).map((c, i) => (
              <Swatch key={c.name} hex={c.hex} name={c.name} size="sm" active={i === colorIdx} onClick={() => setColorIdx(i)} />
            ))}
            {extra > 0 && <span className="ml-1 text-[11px] font-semibold text-slate">+{extra}</span>}
          </div>
          <button
            type="button"
            onClick={() => openQuickView(product, color.name)}
            className="link-underline text-[11px] font-bold uppercase tracking-[0.16em] text-ink"
          >
            View details
          </button>
        </div>
      </div>
    </article>
  );
}
