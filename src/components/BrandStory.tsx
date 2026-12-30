import { useLayoutEffect, useRef } from "react";
import { ArrowRight, Shirt, Clock, Lock, Phone } from "lucide-react";
import logo from "@/assets/logo.webp";
import { brand, photos } from "@/data/brand";
import { products } from "@/data/products";
import { useShop } from "@/context/ShopContext";
import { ProductImage } from "@/components/ui";
import { gsap, ScrollTrigger, useReveal } from "@/lib/motion";

const storyTee = products.find((p) => p.num === 4 && p.blank.startsWith("District")) ?? products[0];

export function BrandStory() {
  const ref = useReveal<HTMLElement>();
  const photo = useRef<HTMLImageElement>(null);
  const { goToShop } = useShop();

  useLayoutEffect(() => {
    const img = photo.current;
    const section = ref.current;
    if (!img || !section) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tween = gsap.fromTo(
        img,
        { yPercent: -8 },
        { yPercent: 8, ease: "none", scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true } }
      );
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });
    return () => mm.revert();
  }, [ref]);

  useLayoutEffect(() => {
    ScrollTrigger.refresh();
  }, []);

  return (
    <section ref={ref} id="about" aria-labelledby="about-title" className="bg-white">
      <div className="grid lg:grid-cols-12">
        {/* Photo column */}
        <div className="relative min-h-[420px] overflow-hidden lg:col-span-6 lg:min-h-[820px]">
          <img
            ref={photo}
            src={photos.hike.src}
            alt={photos.hike.alt}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-[118%] w-full -translate-y-[8%] object-cover object-[57%_50%] will-change-transform"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,16,24,0)_50%,rgba(10,16,24,0.55)_100%)]" />
          <figure data-reveal className="absolute bottom-6 left-5 right-5 flex items-end justify-between gap-6 sm:bottom-10 sm:left-10 sm:right-10">
            <blockquote className="max-w-sm font-serif text-[clamp(1.5rem,2.4vw,2.2rem)] italic leading-tight text-white">“{brand.motto}”</blockquote>
            <button
              type="button"
              onClick={() => goToShop("tees")}
              className="group hidden w-[150px] shrink-0 -rotate-3 rounded-[6px] bg-white p-2 shadow-lift transition-transform duration-700 hover:rotate-0 hover:scale-105 sm:block"
              style={{ transitionTimingFunction: "var(--ease-expo)" }}
              aria-label={`Shop ${storyTee.name}`}
            >
              <div className="tile-noise overflow-hidden rounded-[3px]">
                <ProductImage src={storyTee.colors[0].image} alt={storyTee.name} hex={storyTee.colors[0].hex} loading="lazy" className="merch aspect-[4/5] w-full object-contain" />
              </div>
              <span className="mt-2 block truncate px-1 text-left text-[10px] font-bold uppercase tracking-[0.14em] text-ink">{storyTee.name}</span>
            </button>
          </figure>
        </div>

        {/* Copy column */}
        <div className="flex flex-col justify-center px-5 py-16 sm:px-10 lg:col-span-6 lg:px-16 xl:px-24 lg:py-24">
          <img data-reveal src={logo} alt={`${brand.name} logo`} width={560} height={560} className="h-auto w-36 sm:w-44" />
          <p data-reveal className="eyebrow mt-10 text-ember">
            Our story
          </p>
          <h2 id="about-title" data-reveal className="display mt-4 text-[clamp(2.6rem,5vw,4.6rem)] text-ink text-balance">
            Life is better <span className="text-ember">on the mountain.</span>
          </h2>
          <p data-reveal className="mt-5 font-serif text-[1.35rem] italic leading-snug text-navy">
            {brand.intro}
          </p>
          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-slate">
            {brand.story.map((para) => (
              <p key={para} data-reveal>
                {para}
              </p>
            ))}
          </div>
          <dl data-reveal className="mt-9 grid grid-cols-3 gap-4 border-y border-line py-6">
            {[
              [`${products.length}`, "Ski-inspired designs"],
              ["3", "Collections to explore"],
              ["To order", "Every piece printed for you"],
            ].map(([n, label]) => (
              <div key={label}>
                <dt className="display text-[2rem] text-ink">{n}</dt>
                <dd className="mt-1 text-[12px] leading-snug text-slate">{label}</dd>
              </div>
            ))}
          </dl>
          <div data-reveal className="mt-8 flex flex-wrap items-center gap-4">
            <button type="button" onClick={() => goToShop("all")} className="btn btn-ink">
              Shop the collection <ArrowRight className="btn-arrow h-4 w-4" />
            </button>
            <p className="font-serif text-[1.15rem] italic text-slate">{brand.tagline}</p>
          </div>
        </div>
      </div>

      <TrustStrip />
    </section>
  );
}

function TrustStrip() {
  const items = [
    { icon: Shirt, title: "Made to order", copy: "Every tee is printed when you order it — nothing sits in a warehouse." },
    { icon: Clock, title: "Ships in 7–10 days", copy: brand.fulfilment.shipWindow },
    { icon: Lock, title: "Secure checkout", copy: "Orders are completed on the original Powder Hound store." },
    { icon: Phone, title: "Talk to a human", copy: `Questions? Email us or call ${brand.contact.person} at ${brand.contact.phone}.` },
  ];
  return (
    <div className="bg-ink text-white">
      <ul className="wrap grid grid-cols-2 divide-white/10 lg:grid-cols-4 lg:divide-x">
        {items.map(({ icon: Icon, title, copy }) => (
          <li key={title} data-reveal className="flex gap-4 py-8 pr-4 lg:px-8 lg:first:pl-0 lg:last:pr-0">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 text-ember">
              <Icon className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <div>
              <h3 className="text-[12px] font-bold uppercase tracking-[0.16em]">{title}</h3>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-white/60">{copy}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
