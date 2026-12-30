import { useLayoutEffect, useRef } from "react";
import { ArrowRight, ArrowDown } from "lucide-react";
import heroTee from "@/assets/hero-tee.webp";
import { gsap, ScrollTrigger } from "@/lib/motion";
import { photos, brand } from "@/data/brand";
import { products } from "@/data/products";
import { useShop } from "@/context/ShopContext";

const heroProduct = products.find((p) => p.num === 6 && p.blank.startsWith("District"));

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const { goToShop, openQuickView } = useShop();

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(el);
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(q(".hero-photo"), { scale: 1.12, opacity: 0 }, { scale: 1, opacity: 1, duration: 2, ease: "power2.out" }, 0)
        .fromTo(q(".hero-sun"), { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.6, ease: "power2.out" }, 0.2)
        .fromTo(q(".hero-eyebrow"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.8 }, 0.5)
        .fromTo(q(".hero-word"), { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: 0.14, ease: "power4.out" }, 0.6)
        .fromTo(q(".hero-copy"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.9 }, 1.1)
        .fromTo(q(".hero-cta"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 }, 1.25)
        .fromTo(q(".hero-tee"), { opacity: 0, y: 90, rotate: -10, scale: 0.94 }, { opacity: 1, y: 0, rotate: -4, scale: 1, duration: 1.6, ease: "power3.out" }, 0.7)
        .fromTo(q(".hero-foot"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.8 }, 1.5);

      // Scroll parallax — pure transforms, scrubbed.
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom top",
        scrub: true,
        animation: gsap
          .timeline()
          .to(q(".hero-photo"), { yPercent: 18, ease: "none" }, 0)
          .to(q(".hero-tee-wrap"), { yPercent: -14, ease: "none" }, 0)
          .to(q(".hero-sun"), { yPercent: 30, ease: "none" }, 0)
          .to(q(".hero-text"), { yPercent: 22, opacity: 0.1, ease: "none" }, 0),
      });

      // Gentle pointer parallax on fine pointers.
      let cleanupPointer: (() => void) | undefined;
      if (window.matchMedia("(pointer: fine)").matches) {
        const tee = q(".hero-tee")[0];
        const sun = q(".hero-sun")[0];
        const xTo = gsap.quickTo(tee, "x", { duration: 0.9, ease: "power3.out" });
        const yTo = gsap.quickTo(tee, "y", { duration: 0.9, ease: "power3.out" });
        const sxTo = gsap.quickTo(sun, "x", { duration: 1.2, ease: "power3.out" });
        const syTo = gsap.quickTo(sun, "y", { duration: 1.2, ease: "power3.out" });
        const onMove = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const dx = (e.clientX - r.left) / r.width - 0.5;
          const dy = (e.clientY - r.top) / r.height - 0.5;
          xTo(dx * 26);
          yTo(dy * 18);
          sxTo(dx * -40);
          syTo(dy * -30);
        };
        el.addEventListener("pointermove", onMove);
        cleanupPointer = () => el.removeEventListener("pointermove", onMove);
      }

      return () => {
        st.kill();
        tl.kill();
        cleanupPointer?.();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={root}
      id="home"
      aria-label="Powder Hound Apparel"
      className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink-950 text-white"
    >
      {/* Layer 1 — photography */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <img
          src={photos.freeride.src}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="hero-photo h-[118%] w-full object-cover object-[70%_40%] opacity-40 will-change-transform"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#0a1018_0%,rgba(10,16,24,0.92)_38%,rgba(10,16,24,0.45)_70%,rgba(10,16,24,0.7)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-[linear-gradient(180deg,transparent,#0a1018)]" />
      </div>

      {/* Layer 2 — the sun */}
      <div
        aria-hidden="true"
        className="hero-sun pointer-events-none absolute -z-10 right-[-6%] top-[14%] h-[52vw] max-h-[720px] min-h-[320px] w-[52vw] min-w-[320px] max-w-[720px] rounded-full will-change-transform lg:right-[6%] lg:top-[10%]"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(255,176,32,0.95) 0%, rgba(255,87,28,0.9) 38%, rgba(255,87,28,0.35) 52%, rgba(255,87,28,0) 70%)",
          filter: "blur(2px)",
        }}
      />

      {/* Content */}
      <div className="wrap relative flex flex-1 flex-col pt-28 pb-10 lg:grid lg:grid-cols-12 lg:items-center lg:pb-24 lg:pt-32">
        <div className="hero-text relative z-10 lg:col-span-7 lg:pr-6">
          <p className="hero-eyebrow eyebrow text-ember">
            {brand.short} Apparel <span className="text-white/50">— Ski-inspired graphic tees</span>
          </p>
          <h1 className="display mt-7 text-[clamp(3.6rem,11.5vw,10.5rem)]">
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="hero-word block">Gear up.</span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="hero-word block">
                Stand <span className="text-ember">out.</span>
              </span>
            </span>
          </h1>
          <p className="hero-copy mt-6 max-w-[520px] text-[15px] leading-relaxed text-white/72 sm:text-[17px]">
            Explore the Powder Hound collection. Everyday comfort, distinctive designs, and apparel made to express your style.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <button type="button" className="hero-cta btn btn-ember" onClick={() => goToShop("all")}>
              Shop the collection <ArrowRight className="btn-arrow h-4 w-4" />
            </button>
            <a
              href="#featured"
              className="hero-cta btn btn-ghost-light"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("featured")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Explore our designs
            </a>
          </div>
        </div>

        {/* Layer 3 — the tee */}
        <div className="hero-tee-wrap relative mt-10 flex justify-center lg:col-span-5 lg:mt-0 lg:justify-end">
          <button
            type="button"
            onClick={() => heroProduct && openQuickView(heroProduct)}
            className="hero-tee group relative block w-[min(78vw,420px)] will-change-transform lg:w-[min(36vw,560px)] focus-visible:outline-none"
            aria-label={heroProduct ? `Quick view ${heroProduct.name}` : "Featured tee"}
          >
            <img
              src={heroTee}
              alt={heroProduct ? `${heroProduct.name} in Black` : "Powder Hound tee"}
              width={1237}
              height={1300}
              className="h-auto w-full drop-shadow-[0_40px_60px_rgba(0,0,0,0.6)] transition-transform duration-700 group-hover:scale-[1.02]"
              style={{ transitionTimingFunction: "var(--ease-expo)" }}
            />
            {heroProduct && (
              <span className="absolute left-1/2 top-[101%] flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full border border-white/15 bg-ink-950/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/80 backdrop-blur-md transition-colors group-hover:border-ember/60 group-hover:text-white lg:left-auto lg:right-2 lg:top-[88%] lg:translate-x-0">
                <span className="h-1.5 w-1.5 rounded-full bg-ember" />
                {heroProduct.name} · ${heroProduct.price.toFixed(2)}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Foot strip */}
      <div className="hero-foot wrap relative z-10 flex items-center justify-between gap-6 border-t border-white/10 py-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/55">
        <a
          href="#featured"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("featured")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="group inline-flex items-center gap-3 transition-colors hover:text-white"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full border border-white/20 transition-colors group-hover:border-white/60">
            <ArrowDown className="h-4 w-4 transition-transform duration-500 group-hover:translate-y-0.5" />
          </span>
          Scroll
        </a>
        <ul className="hidden items-center gap-8 sm:flex">
          <li>{products.length} designs</li>
          <li className="h-1 w-1 rounded-full bg-ember" aria-hidden="true" />
          <li>Made to order</li>
          <li className="h-1 w-1 rounded-full bg-ember" aria-hidden="true" />
          <li>Ships in 7–10 days</li>
        </ul>
        <p className="font-serif text-[1.1rem] normal-case italic tracking-normal text-white/70">{brand.tagline}</p>
      </div>
    </section>
  );
}
