import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { Search, SlidersHorizontal, X, ChevronDown, Bell } from "lucide-react";
import { ALL_SIZES, products } from "@/data/products";
import { useShop, type CategoryFilter } from "@/context/ShopContext";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/ui";
import { gsap, prefersReducedMotion, refreshScrollTriggers, useReveal } from "@/lib/motion";
import { cn } from "@/utils/cn";

type Sort = "featured" | "price-asc" | "price-desc" | "name-asc" | "name-desc";

const CATEGORY_PILLS: { key: CategoryFilter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "tees", label: "T-Shirts" },
  { key: "long-sleeve", label: "Long-Sleeve" },
  { key: "hoodies", label: "Hoodies" },
  { key: "bruce", label: "Bruce the King" },
];

const SORTS: { key: Sort; label: string }[] = [
  { key: "featured", label: "Featured" },
  { key: "price-asc", label: "Price: low to high" },
  { key: "price-desc", label: "Price: high to low" },
  { key: "name-asc", label: "Name: A to Z" },
  { key: "name-desc", label: "Name: Z to A" },
];

export function ShopSection() {
  const ref = useReveal<HTMLElement>();
  const grid = useRef<HTMLDivElement>(null);
  const { categoryFilter, setCategoryFilter } = useShop();
  const [query, setQuery] = useState("");
  const [size, setSize] = useState("");
  const [sort, setSort] = useState<Sort>("featured");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const terms = q.split(/\s+/).filter(Boolean);
    let list = products.filter((p) => {
      if (categoryFilter === "bruce") {
        if (p.collection !== "Bruce the King") return false;
      } else if (categoryFilter !== "all" && p.category !== categoryFilter) return false;
      if (size && !p.sizes.includes(size)) return false;
      if (terms.length) {
        const hay = `${p.name} ${p.blank} ${p.collection} ${p.category} ${p.tagline ?? ""} ${p.colors.map((c) => c.name).join(" ")} ${p.description.join(" ")} ski tee shirt`.toLowerCase();
        if (!terms.every((t) => hay.includes(t))) return false;
      }
      return true;
    });
    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price || a.name.localeCompare(b.name));
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price || a.name.localeCompare(b.name));
        break;
      case "name-asc":
        list = [...list].sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "name-desc":
        list = [...list].sort((a, b) => b.name.localeCompare(a.name));
        break;
    }
    return list;
  }, [query, categoryFilter, size, sort]);

  const resultKey = results.map((p) => p.id).join("|");
  const activeFilters = (categoryFilter !== "all" ? 1 : 0) + (size ? 1 : 0) + (query.trim() ? 1 : 0) + (sort !== "featured" ? 1 : 0);

  const clearAll = () => {
    setQuery("");
    setSize("");
    setSort("featured");
    setCategoryFilter("all");
  };

  // Stagger cards in whenever the result set changes.
  useLayoutEffect(() => {
    const el = grid.current;
    if (!el) return;
    const items = el.querySelectorAll<HTMLElement>("[data-grid-item]");
    if (!items.length) {
      refreshScrollTriggers();
      return;
    }
    if (prefersReducedMotion()) {
      gsap.set(items, { opacity: 1, y: 0 });
      refreshScrollTriggers();
      return;
    }
    const tween = gsap.fromTo(
      items,
      { opacity: 0, y: 22 },
      { opacity: 1, y: 0, duration: 0.65, ease: "power3.out", stagger: { each: 0.045, from: "start" }, clearProps: "transform", overwrite: true }
    );
    refreshScrollTriggers();
    return () => {
      tween.kill();
    };
  }, [resultKey]);

  return (
    <section ref={ref} id="shop" aria-labelledby="shop-title" className="bg-white py-20 lg:py-28">
      <div className="wrap">
        <SectionHeading
          eyebrow="Shop all"
          title={
            <span id="shop-title">
              The full <span className="text-ember">collection</span>
            </span>
          }
          copy={`${products.length} ski-inspired designs across tees and long sleeves. Every piece is printed to order — allow 7 to 10 days to ship.`}
        />

        {/* Controls */}
        <div data-reveal className="mt-10 rounded-[8px] border border-line bg-snow/60 p-3 sm:p-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <label className="relative flex-1">
              <span className="sr-only">Search products</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search designs, colors, slogans…"
                className="field pl-11"
                autoComplete="off"
              />
            </label>
            <div className="grid grid-cols-2 gap-3 lg:flex">
              <label className="relative">
                <span className="sr-only">Filter by size</span>
                <select value={size} onChange={(e) => setSize(e.target.value)} className="field appearance-none pr-10">
                  <option value="">All sizes</option>
                  {ALL_SIZES.map((s) => (
                    <option key={s} value={s}>
                      Size {s}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate" />
              </label>
              <label className="relative">
                <span className="sr-only">Sort products</span>
                <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="field appearance-none pr-10">
                  {SORTS.map((s) => (
                    <option key={s.key} value={s.key}>
                      {s.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate" />
              </label>
            </div>
          </div>

          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 py-1" role="group" aria-label="Filter by category">
              {CATEGORY_PILLS.map((pill) => {
                const active = categoryFilter === pill.key;
                const count =
                  pill.key === "all" ? products.length : pill.key === "bruce" ? products.filter((p) => p.collection === "Bruce the King").length : products.filter((p) => p.category === pill.key).length;
                return (
                  <button
                    key={pill.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategoryFilter(pill.key)}
                    className={cn("chip shrink-0 gap-2", active ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink")}
                  >
                    {pill.label}
                    <span className={cn("text-[10px] tabular-nums", active ? "text-white/60" : "text-slate")}>{count}</span>
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-4 text-[12px] text-slate">
              <span className="inline-flex items-center gap-2">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span aria-live="polite">
                  {results.length} of {products.length}
                </span>
              </span>
              {activeFilters > 0 && (
                <button type="button" onClick={clearAll} className="inline-flex items-center gap-1.5 font-semibold text-ink underline-offset-4 hover:underline">
                  <X className="h-3.5 w-3.5" /> Clear filters
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Grid */}
        <div ref={grid} className="mt-10">
          {results.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-4">
              {results.map((p) => (
                <div key={p.id} data-grid-item>
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          ) : categoryFilter === "hoodies" && !query.trim() ? (
            <EmptyState
              icon={<Bell className="h-6 w-6" />}
              title="Hoodies are coming soon"
              copy="There are no hoodies in the Powder Hound catalog yet. Leave your email and we’ll let you know the moment they drop — in the meantime, the tees and long sleeves are ready to ship."
              actions={
                <>
                  <a
                    href="#newsletter"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById("newsletter")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="btn btn-ember"
                  >
                    Notify me
                  </a>
                  <button type="button" onClick={() => setCategoryFilter("all")} className="btn btn-ghost-dark">
                    Shop all designs
                  </button>
                </>
              }
            />
          ) : (
            <EmptyState
              icon={<Search className="h-6 w-6" />}
              title="No designs match"
              copy={`We couldn’t find anything for ${query.trim() ? `“${query.trim()}”` : "those filters"}. Try a color, a slogan, or clear the filters to see the whole collection.`}
              actions={
                <button type="button" onClick={clearAll} className="btn btn-ink">
                  Clear filters
                </button>
              }
            />
          )}
        </div>

        <p className="mt-12 text-center text-[12px] text-slate">
          Design names reflect each shirt’s printed graphic. All tees are printed on the District Perfect Tri DTG Tee; long sleeves on the Comfort Colors Ringspun Long Sleeve.
        </p>
      </div>
    </section>
  );
}

function EmptyState({ icon, title, copy, actions }: { icon: React.ReactNode; title: string; copy: string; actions: React.ReactNode }) {
  return (
    <div data-grid-item className="tile-noise mx-auto flex max-w-xl flex-col items-center rounded-[8px] px-6 py-16 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-ember shadow-card">{icon}</span>
      <h3 className="display mt-6 text-[2rem] text-ink">{title}</h3>
      <p className="mt-3 max-w-md text-[14px] leading-relaxed text-slate">{copy}</p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">{actions}</div>
    </div>
  );
}
