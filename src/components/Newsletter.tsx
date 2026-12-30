import { useState, type FormEvent } from "react";
import { ArrowRight, Check, Mail, ExternalLink } from "lucide-react";
import { brand, photos, navLinks } from "@/data/brand";
import { products } from "@/data/products";
import { useShop } from "@/context/ShopContext";
import { Wordmark } from "@/components/ui";
import { useReveal } from "@/lib/motion";
import { cn } from "@/utils/cn";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Newsletter() {
  const ref = useReveal<HTMLElement>();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!value) {
      setStatus("error");
      setMessage("Please enter your email address.");
      return;
    }
    if (!EMAIL_RE.test(value)) {
      setStatus("error");
      setMessage("That email doesn’t look right — check for typos and try again.");
      return;
    }
    setStatus("sending");
    setMessage("");
    // Simulated subscription — no data leaves the browser.
    window.setTimeout(() => {
      setStatus("success");
      setMessage(`You’re on the list, ${value}. (Demo — no email was sent.)`);
      setEmail("");
    }, 1100);
  };

  return (
    <section ref={ref} id="newsletter" aria-labelledby="newsletter-title" className="grain relative isolate overflow-hidden bg-ink-950 py-24 text-white lg:py-32">
      <img src={photos.matterhorn.src} alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-0 -z-10 h-full w-full object-cover object-center opacity-45" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,16,24,0.7),rgba(10,16,24,0.55)_50%,#0a1018)]" />
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p data-reveal className="eyebrow text-ember">
            Newsletter
          </p>
          <h2 id="newsletter-title" data-reveal className="display mt-4 text-[clamp(2.8rem,6.5vw,6rem)] text-balance">
            First tracks. <span className="text-ember">First to know.</span>
          </h2>
          <p data-reveal className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/70">
            New designs, powder-day drops and the word on hoodies — straight to your inbox. No spam, just snow.
          </p>
        </div>
        <form data-reveal onSubmit={submit} noValidate className="lg:col-span-5" aria-describedby="newsletter-feedback">
          <label htmlFor="newsletter-email" className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/70">
            Email address
          </label>
          <div className={cn("mt-3 flex flex-col gap-3 sm:flex-row", status === "success" && "hidden")}>
            <div className="relative flex-1">
              <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
              <input
                id="newsletter-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "error") setStatus("idle");
                }}
                placeholder="you@mountain.com"
                aria-invalid={status === "error"}
                className={cn(
                  "min-h-14 w-full rounded-[3px] border bg-white/8 pl-11 pr-4 text-[15px] text-white placeholder:text-white/40 backdrop-blur-sm transition-colors focus:border-ember focus:outline-none",
                  status === "error" ? "border-ember" : "border-white/25"
                )}
              />
            </div>
            <button type="submit" disabled={status === "sending"} className="btn btn-ember min-h-14 disabled:opacity-70">
              {status === "sending" ? "Subscribing…" : "Subscribe"} <ArrowRight className="btn-arrow h-4 w-4" />
            </button>
          </div>
          <p
            id="newsletter-feedback"
            role={status === "error" ? "alert" : "status"}
            className={cn("mt-3 flex items-start gap-2 text-[13px]", status === "error" ? "text-ember" : "text-white/80", !message && "sr-only")}
          >
            {status === "success" && <Check className="mt-0.5 h-4 w-4 shrink-0 text-ember" />}
            {message || "We’ll only use your email for Powder Hound updates."}
          </p>
          {status === "success" && (
            <button
              type="button"
              onClick={() => {
                setStatus("idle");
                setMessage("");
              }}
              className="mt-4 text-[11px] font-bold uppercase tracking-[0.16em] text-white/60 hover:text-white"
            >
              Add another email
            </button>
          )}
          {status !== "success" && <p className="mt-2 text-[11px] text-white/45">Demo signup — nothing is sent or stored.</p>}
        </form>
      </div>
    </section>
  );
}

export function Footer() {
  const { goToShop } = useShop();
  const year = new Date().getFullYear();
  const shopLinks = navLinks.filter((l) => l.section === "shop");

  return (
    <footer className="bg-ink-950 text-white">
      <div className="wrap grid gap-12 border-t border-white/10 py-16 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-5">
          <Wordmark light />
          <p className="mt-5 max-w-sm text-[14px] leading-relaxed text-white/65">
            Ski-inspired apparel for people who spend their winters chasing snow and their summers dreaming about the next powder day.
          </p>
          <p className="mt-5 font-serif text-[1.3rem] italic text-white/80">{brand.tagline}</p>
        </div>

        <nav aria-label="Shop" className="lg:col-span-2">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/50">Shop</h3>
          <ul className="mt-5 space-y-3 text-[14px]">
            {shopLinks.map((l) => (
              <li key={l.label}>
                <button type="button" onClick={() => goToShop(l.category ?? "all")} className="link-underline text-white/85 hover:text-white">
                  {l.label}
                  {l.category === "hoodies" && <span className="ml-2 text-[10px] uppercase tracking-[0.14em] text-ember">Soon</span>}
                </button>
              </li>
            ))}
            <li>
              <button type="button" onClick={() => goToShop("bruce")} className="link-underline text-white/85 hover:text-white">
                Bruce the King
              </button>
            </li>
          </ul>
        </nav>

        <nav aria-label="Explore" className="lg:col-span-2">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/50">Explore</h3>
          <ul className="mt-5 space-y-3 text-[14px]">
            {[
              ["Featured designs", "featured"],
              ["Categories", "collections"],
              ["Our story", "about"],
              ["Newsletter", "newsletter"],
            ].map(([label, id]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="link-underline text-white/85 hover:text-white"
                >
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a href={brand.storeUrl} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1.5 text-white/85 hover:text-white">
                Original store <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </li>
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/50">Contact</h3>
          <ul className="mt-5 space-y-3 text-[14px]">
            <li>
              <a href={`mailto:${brand.contact.email}`} className="link-underline break-all text-white/85 hover:text-white">
                {brand.contact.email}
              </a>
            </li>
            <li>
              <a href={brand.contact.phoneHref} className="link-underline text-white/85 hover:text-white">
                {brand.contact.person} · {brand.contact.phone}
              </a>
            </li>
            <li className="text-white/55">{brand.organization}</li>
          </ul>
          <p className="mt-6 text-[12px] leading-relaxed text-white/45">
            {brand.fulfilment.madeToOrder} {brand.fulfilment.shipWindow}
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-3 py-6 text-[12px] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {brand.name} · {brand.organization}. All rights reserved.
          </p>
          <p>
            Frontend concept storefront · {products.length} designs · Orders are placed on the original store.
          </p>
        </div>
      </div>
    </footer>
  );
}
