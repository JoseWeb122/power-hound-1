import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { featuredProducts } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/ui";
import { useReveal } from "@/lib/motion";
import { useShop } from "@/context/ShopContext";
import { cn } from "@/utils/cn";

export function FeaturedCarousel() {
  const ref = useReveal<HTMLElement>();
  const track = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const { goToShop } = useShop();

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 1);
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft >= max - 4);
  }, []);

  useEffect(() => {
    measure();
    const el = track.current;
    if (!el) return;
    el.addEventListener("scroll", measure, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", measure);
      ro.disconnect();
    };
  }, [measure]);

  const scrollByCards = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + 20 : el.clientWidth * 0.8;
    const visible = Math.max(1, Math.floor(el.clientWidth / step));
    el.scrollBy({ left: dir * step * visible, behavior: "smooth" });
  };

  return (
    <section ref={ref} id="featured" aria-labelledby="featured-title" className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="wrap">
        <SectionHeading
          eyebrow="Featured designs"
          title={
            <span id="featured-title">
              The <span className="text-ember">alpine</span> edit
            </span>
          }
          copy="Nine designs we keep reaching for — soft tri-blend tees with our ski-inspired graphics, printed to order."
          action={
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByCards(-1)}
                disabled={atStart}
                aria-label="Previous products"
                className="grid h-12 w-12 place-items-center rounded-full border border-line transition-colors hover:border-ink hover:bg-ink hover:text-white disabled:opacity-30 disabled:hover:border-line disabled:hover:bg-transparent disabled:hover:text-ink"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCards(1)}
                disabled={atEnd}
                aria-label="Next products"
                className="grid h-12 w-12 place-items-center rounded-full border border-line transition-colors hover:border-ink hover:bg-ink hover:text-white disabled:opacity-30 disabled:hover:border-line disabled:hover:bg-transparent disabled:hover:text-ink"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          }
        />
      </div>

      <div
        ref={track}
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-4 sm:px-8 lg:px-12"
        style={{ scrollPaddingInline: "max(1.25rem, calc((100vw - 1480px) / 2 + 3rem))", WebkitOverflowScrolling: "touch" }}
        aria-label="Featured products"
      >
        {featuredProducts.map((p, i) => (
          <div key={p.id} data-card data-reveal className="w-[76vw] shrink-0 snap-start sm:w-[340px] lg:w-[320px] xl:w-[340px]">
            <ProductCard product={p} eager={i < 3} />
          </div>
        ))}
        <div className="w-[76vw] shrink-0 snap-start sm:w-[340px] lg:w-[320px] xl:w-[340px]">
          <button
            type="button"
            onClick={() => goToShop("all")}
            className="group relative flex aspect-[4/5] w-full flex-col items-start justify-end overflow-hidden rounded-[6px] bg-ink p-7 text-left text-white"
          >
            <span className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-ember/80 blur-2xl transition-transform duration-700 group-hover:scale-125" />
            <span className="eyebrow text-ember">Shop all</span>
            <span className="display mt-4 text-[2.6rem] leading-[0.95]">
              Every
              <br />
              design
            </span>
            <span className="mt-6 inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.16em]">
              Browse the collection
              <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
            </span>
          </button>
        </div>
      </div>

      <div className="wrap mt-6 flex items-center gap-5">
        <div className="relative h-px flex-1 bg-line">
          <span className="absolute left-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-ember transition-[width] duration-300" style={{ width: `${Math.max(8, progress * 100)}%` }} />
        </div>
        <p className={cn("text-[11px] font-semibold uppercase tracking-[0.18em] text-slate")}>Swipe or use arrows</p>
      </div>
    </section>
  );
}
