import { useEffect, useState } from "react";
import { Menu, ShoppingBag, X, ArrowUpRight } from "lucide-react";
import { navLinks, brand } from "@/data/brand";
import { useShop } from "@/context/ShopContext";
import { Wordmark } from "@/components/ui";
import { cn } from "@/utils/cn";

const SECTIONS = ["home", "featured", "collections", "shop", "about", "newsletter"];

export function Navbar() {
  const { bagCount, openBag, goToShop, categoryFilter, menuOpen, setMenuOpen } = useShop();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [bump, setBump] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.1, 0.25, 0.5] }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (bagCount === 0) return;
    setBump(true);
    const t = window.setTimeout(() => setBump(false), 450);
    return () => window.clearTimeout(t);
  }, [bagCount]);

  const onHero = !scrolled && !menuOpen;
  const shopActive = active === "shop" || active === "featured" || active === "collections";

  const isActive = (link: (typeof navLinks)[number]) => {
    if (link.section === "shop") return shopActive && (link.category ?? "all") === categoryFilter;
    return active === link.section;
  };

  const handleNav = (link: (typeof navLinks)[number]) => {
    if (link.section === "shop") {
      goToShop(link.category ?? "all");
    } else {
      setMenuOpen(false);
      document.getElementById(link.section)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter,color] duration-500",
          onHero ? "bg-transparent text-white" : "bg-white/92 text-ink shadow-[0_1px_0_rgba(15,23,34,0.06),0_12px_32px_-24px_rgba(15,23,34,0.35)] backdrop-blur-md"
        )}
        style={{ transitionTimingFunction: "var(--ease-expo)" }}
      >
        <div className={cn("wrap flex items-center justify-between transition-[height] duration-500", scrolled ? "h-16" : "h-20")}>
          <a
            href="#home"
            className="shrink-0"
            aria-label={`${brand.name} home`}
            onClick={(e) => {
              e.preventDefault();
              setMenuOpen(false);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <Wordmark light={onHero} />
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    aria-current={isActive(link) ? "true" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(link);
                    }}
                    className={cn(
                      "link-underline text-[12px] font-semibold uppercase tracking-[0.16em] transition-opacity hover:opacity-100",
                      isActive(link) ? "opacity-100" : "opacity-70"
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openBag}
              aria-label={`Open bag, ${bagCount} item${bagCount === 1 ? "" : "s"}`}
              className={cn(
                "relative grid h-11 w-11 place-items-center rounded-full transition-colors",
                onHero ? "hover:bg-white/10" : "hover:bg-snow"
              )}
            >
              <ShoppingBag className="h-5 w-5" strokeWidth={1.75} />
              <span
                className={cn(
                  "absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-ember px-1 text-[10px] font-bold text-white transition-transform duration-300",
                  bagCount === 0 && "scale-0",
                  bump && "scale-125"
                )}
                style={{ transitionTimingFunction: "var(--ease-expo)" }}
                aria-hidden="true"
              >
                {bagCount > 99 ? "99+" : bagCount}
              </span>
            </button>
            <button
              type="button"
              className={cn("grid h-11 w-11 place-items-center rounded-full transition-colors lg:hidden", onHero ? "hover:bg-white/10" : "hover:bg-snow")}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" strokeWidth={1.75} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-0 z-40 flex flex-col bg-white pt-24 transition-[opacity,visibility] duration-300 lg:hidden",
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        )}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile" className="wrap flex-1 overflow-y-auto">
          <ul className="divide-y divide-line border-y border-line">
            {navLinks.map((link, i) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(link);
                  }}
                  className={cn(
                    "display flex items-center justify-between py-5 text-[2rem] transition-[transform,opacity] duration-500",
                    menuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
                    isActive(link) ? "text-ember" : "text-ink"
                  )}
                  style={{ transitionDelay: menuOpen ? `${80 + i * 50}ms` : "0ms", transitionTimingFunction: "var(--ease-expo)" }}
                >
                  {link.label}
                  <ArrowUpRight className="h-6 w-6 opacity-40" />
                </a>
              </li>
            ))}
          </ul>
          <div className="py-8">
            <p className="font-serif text-[1.35rem] italic text-slate">{brand.tagline}</p>
            <button type="button" onClick={openBag} className="btn btn-ink mt-6 w-full">
              <ShoppingBag className="h-4 w-4" /> View bag ({bagCount})
            </button>
          </div>
        </nav>
      </div>
    </>
  );
}
