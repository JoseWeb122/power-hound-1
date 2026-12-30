import { useEffect, useRef, useState } from "react";
import { X, ShoppingBag, Trash2, ArrowRight, Lock, CheckCircle2 } from "lucide-react";
import { products, formatPrice } from "@/data/products";
import { useShop } from "@/context/ShopContext";
import { ProductImage, QtyStepper } from "@/components/ui";
import { brand } from "@/data/brand";

export function BagDrawer() {
  const { bag, bagOpen, closeBag, updateQty, removeLine, subtotal, bagCount, clearBag, goToShop } = useShop();
  const [stage, setStage] = useState<"bag" | "placing" | "done">("bag");
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!bagOpen) return;
    setStage("bag");
    const t = window.setTimeout(() => closeBtn.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBag();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [bagOpen, closeBag]);

  const demoCheckout = () => {
    setStage("placing");
    window.setTimeout(() => {
      setStage("done");
      clearBag();
    }, 1400);
  };

  if (!bagOpen) return null;

  const lines = bag
    .map((l) => ({ line: l, product: products.find((p) => p.id === l.productId)! }))
    .filter((x) => x.product);

  return (
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-labelledby="bag-title">
      <button type="button" aria-label="Close bag" onClick={closeBag} className="anim-fade absolute inset-0 bg-ink-950/55 backdrop-blur-[2px]" />
      <aside className="anim-slide-right absolute inset-y-0 right-0 flex w-full max-w-[460px] flex-col bg-white shadow-drawer">
        <header className="flex items-center justify-between border-b border-line px-6 py-5">
          <h2 id="bag-title" className="display flex items-center gap-3 text-[1.6rem] text-ink">
            <ShoppingBag className="h-5 w-5" strokeWidth={1.75} />
            Your bag <span className="text-[14px] font-sans font-semibold normal-case tracking-normal text-slate">({bagCount})</span>
          </h2>
          <button ref={closeBtn} type="button" onClick={closeBag} aria-label="Close bag" className="grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-snow">
            <X className="h-5 w-5" />
          </button>
        </header>

        {stage === "done" ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <CheckCircle2 className="h-12 w-12 text-ember" strokeWidth={1.5} />
            <h3 className="display mt-6 text-[2rem] text-ink">Demo complete</h3>
            <p className="mt-3 max-w-xs text-[14px] leading-relaxed text-slate">
              This storefront is a frontend demo — no order was placed and no payment was collected. To buy for real, visit the original Powder Hound store.
            </p>
            <a href={brand.storeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ink mt-7">
              Visit the original store <ArrowRight className="btn-arrow h-4 w-4" />
            </a>
            <button type="button" onClick={closeBag} className="mt-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-slate hover:text-ink">
              Continue shopping
            </button>
          </div>
        ) : lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <span className="tile-noise grid h-20 w-20 place-items-center rounded-full">
              <ShoppingBag className="h-7 w-7 text-slate" strokeWidth={1.5} />
            </span>
            <h3 className="display mt-6 text-[2rem] text-ink">Your bag is empty</h3>
            <p className="mt-3 max-w-xs text-[14px] leading-relaxed text-slate">Nothing in here yet. The alpine edit is a good place to start.</p>
            <button
              type="button"
              onClick={() => {
                closeBag();
                goToShop("all");
              }}
              className="btn btn-ember mt-7"
            >
              Continue shopping <ArrowRight className="btn-arrow h-4 w-4" />
            </button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
              {lines.map(({ line, product }) => {
                const color = product.colors.find((c) => c.name === line.color) ?? product.colors[0];
                return (
                  <li key={line.key} className="flex gap-4 py-5">
                    <div className="tile-noise h-28 w-24 shrink-0 overflow-hidden rounded-[4px]">
                      <ProductImage src={color.image} alt={`${product.name}, ${color.name}`} hex={color.hex} loading="lazy" className="merch h-full w-full object-contain p-1" />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate text-[14px] font-semibold text-ink">{product.name}</p>
                          <p className="mt-0.5 text-[12px] text-slate">
                            {color.name} · Size {line.size}
                          </p>
                        </div>
                        <p className="shrink-0 text-[14px] font-semibold tabular-nums text-ink">{formatPrice(product.price * line.qty)}</p>
                      </div>
                      <div className="mt-auto flex items-center justify-between pt-3">
                        <QtyStepper small value={line.qty} onChange={(n) => updateQty(line.key, n)} label={`Quantity for ${product.name}`} />
                        <button
                          type="button"
                          onClick={() => removeLine(line.key)}
                          className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate transition-colors hover:text-ember"
                        >
                          <Trash2 className="h-3.5 w-3.5" /> Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <footer className="border-t border-line bg-white px-6 py-5">
              <div className="flex items-center justify-between text-[15px] font-semibold text-ink">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatPrice(subtotal)}</span>
              </div>
              <p className="mt-1 text-[12px] text-slate">Shipping and taxes are calculated at checkout. {brand.fulfilment.madeToOrder}</p>
              <button type="button" onClick={demoCheckout} disabled={stage === "placing"} className="btn btn-ember mt-4 w-full disabled:opacity-70">
                {stage === "placing" ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> Processing demo…
                  </>
                ) : (
                  <>
                    <Lock className="h-4 w-4" /> Demo checkout
                  </>
                )}
              </button>
              <button type="button" onClick={closeBag} className="mt-3 w-full text-center text-[12px] font-semibold uppercase tracking-[0.16em] text-slate transition-colors hover:text-ink">
                Continue shopping
              </button>
              <p className="mt-3 text-center text-[11px] text-slate/80">Demo only — no payment details are collected and no real order is placed.</p>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
