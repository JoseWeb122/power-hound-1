import { ArrowRight, Bell } from "lucide-react";
import { photos } from "@/data/brand";
import { products, type Category } from "@/data/products";
import { useShop } from "@/context/ShopContext";
import { ProductImage, SectionHeading } from "@/components/ui";
import { useReveal } from "@/lib/motion";
import { cn } from "@/utils/cn";

interface CategoryCard {
  key: Category;
  title: string;
  copy: string;
  photo: { src: string; alt: string };
  position: string;
  productNum?: number;
  productBlank?: string;
}

const cards: CategoryCard[] = [
  {
    key: "tees",
    title: "T-Shirts",
    copy: "Soft 4.9 oz tri-blend tees, printed direct-to-garment with our ski-inspired graphics and après humor.",
    photo: photos.chairlift,
    position: "60% 50%",
    productNum: 1,
    productBlank: "District",
  },
  {
    key: "long-sleeve",
    title: "Long-Sleeve",
    copy: "Garment-dyed 100% ringspun cotton long sleeves for cold mornings and long après afternoons.",
    photo: photos.hike,
    position: "57% 50%",
    productNum: 2,
    productBlank: "Comfort",
  },
  {
    key: "hoodies",
    title: "Hoodies",
    copy: "Not in the catalog yet. Join the list and we’ll let you know when Powder Hound hoodies drop.",
    photo: photos.dog,
    position: "54% 47%",
  },
];

export function CategoryShowcase() {
  const ref = useReveal<HTMLElement>();
  const { goToShop } = useShop();

  return (
    <section ref={ref} id="collections" aria-labelledby="collections-title" className="bg-snow py-20 lg:py-28">
      <div className="wrap">
        <SectionHeading
          eyebrow="Shop by category"
          title={
            <span id="collections-title">
              Built for the <span className="text-ember">mountain</span>, worn everywhere
            </span>
          }
          copy="Three ways to wear Powder Hound — from first chair to the last light on the mountain."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {cards.map((card, i) => {
            const count = products.filter((p) => p.category === card.key).length;
            const product = card.productNum ? products.find((p) => p.num === card.productNum && p.blank.startsWith(card.productBlank ?? "")) : undefined;
            const comingSoon = count === 0;
            return (
              <article
                key={card.key}
                data-reveal
                className={cn("group relative isolate overflow-hidden rounded-[8px] bg-ink text-white", "aspect-[4/5] md:aspect-[3/4] lg:aspect-[4/5]", i === 1 && "md:translate-y-8")}
              >
                <img
                  src={card.photo.src}
                  alt={card.photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-[1200ms] will-change-transform group-hover:scale-[1.08]"
                  style={{ objectPosition: card.position, transitionTimingFunction: "var(--ease-expo)" }}
                />
                <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,16,24,0.15)_0%,rgba(10,16,24,0.1)_40%,rgba(10,16,24,0.88)_100%)] transition-opacity duration-700" />
                <div className="absolute inset-0 -z-10 bg-ember/0 transition-colors duration-700 group-hover:bg-ember/10" />

                {/* Top row */}
                <div className="flex items-start justify-between p-5 lg:p-6">
                  <span className="rounded-full border border-white/25 bg-ink-950/40 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] backdrop-blur-md">
                    {comingSoon ? "Coming soon" : `${count} design${count === 1 ? "" : "s"}`}
                  </span>
                  {product && (
                    <div
                      className="w-[34%] max-w-[150px] rotate-3 rounded-[6px] bg-white p-2 shadow-lift transition-transform duration-700 group-hover:-rotate-2 group-hover:scale-105"
                      style={{ transitionTimingFunction: "var(--ease-expo)" }}
                    >
                      <div className="tile-noise overflow-hidden rounded-[3px]">
                        <ProductImage src={product.colors[0].image} alt={product.name} hex={product.colors[0].hex} loading="lazy" className="merch aspect-[4/5] w-full object-contain" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom */}
                <div className="absolute inset-x-0 bottom-0 p-6 lg:p-8">
                  <h3 className="display text-[clamp(2.4rem,4vw,3.6rem)]">{card.title}</h3>
                  <p className="mt-3 max-w-[32ch] text-[13.5px] leading-relaxed text-white/75">{card.copy}</p>
                  {comingSoon ? (
                    <a
                      href="#newsletter"
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById("newsletter")?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="mt-6 inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em]"
                    >
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-ink transition-colors group-hover:bg-ember group-hover:text-white">
                        <Bell className="h-4 w-4" />
                      </span>
                      Notify me
                    </a>
                  ) : (
                    <button type="button" onClick={() => goToShop(card.key)} className="mt-6 inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em]">
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-ink transition-[background-color,color,transform] duration-500 group-hover:translate-x-1 group-hover:bg-ember group-hover:text-white">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                      Explore collection
                    </button>
                  )}
                </div>

                {/* Whole-card click target for shoppable categories */}
                {!comingSoon && (
                  <button type="button" onClick={() => goToShop(card.key)} className="absolute inset-0 -z-[5]" aria-label={`Explore ${card.title}`} tabIndex={-1} />
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
