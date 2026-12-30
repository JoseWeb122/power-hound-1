import { useLayoutEffect, useRef, useState, useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: "power3.out", duration: 0.9 });

export { gsap, ScrollTrigger };

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(prefersReducedMotion);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

/**
 * Scroll-triggered reveal for any `[data-reveal]` descendants of the returned ref.
 * Elements animate once (opacity + translateY) and ScrollTriggers are cleaned up
 * via gsap.context. Honors prefers-reduced-motion through gsap.matchMedia.
 */
export function useReveal<T extends HTMLElement>(deps: unknown[] = []): RefObject<T | null> {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const items = gsap.utils.toArray<HTMLElement>(el.querySelectorAll("[data-reveal]"));
      if (!items.length) return;
      gsap.set(items, { opacity: 0, y: 28 });
      ScrollTrigger.batch(items, {
        start: "top 88%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.09,
            ease: "power3.out",
            overwrite: true,
            clearProps: "transform",
          }),
      });
    });
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(el.querySelectorAll("[data-reveal]"), { opacity: 1, y: 0 });
    });
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return ref;
}

/** Keeps ScrollTrigger measurements fresh after layout-affecting state changes. */
export function refreshScrollTriggers() {
  requestAnimationFrame(() => ScrollTrigger.refresh());
}

/**
 * Web fonts, lazy images and async layout can shift section positions after
 * ScrollTriggers are measured. Re-measure whenever the document height changes,
 * once fonts are ready and after window load. Installed once per page.
 */
let refreshersInstalled = false;
export function installScrollTriggerRefreshers() {
  if (refreshersInstalled || typeof window === "undefined") return () => {};
  refreshersInstalled = true;
  ScrollTrigger.config({ ignoreMobileResize: true });

  const refresh = () => ScrollTrigger.refresh();
  let raf = 0;
  let lastHeight = document.documentElement.scrollHeight;
  const ro = new ResizeObserver(() => {
    const h = document.documentElement.scrollHeight;
    if (Math.abs(h - lastHeight) < 2) return;
    lastHeight = h;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(refresh);
  });
  ro.observe(document.body);

  if (document.fonts?.ready) document.fonts.ready.then(() => requestAnimationFrame(refresh));
  window.addEventListener("load", refresh);
  const late = window.setTimeout(refresh, 2500);

  return () => {
    ro.disconnect();
    cancelAnimationFrame(raf);
    window.clearTimeout(late);
    window.removeEventListener("load", refresh);
    refreshersInstalled = false;
  };
}
