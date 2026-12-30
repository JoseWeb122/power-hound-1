import { ShopProvider, useShop } from "@/context/ShopContext";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { FeaturedCarousel } from "@/components/FeaturedCarousel";
import { CategoryShowcase } from "@/components/CategoryShowcase";
import { ShopSection } from "@/components/ShopSection";
import { BrandStory } from "@/components/BrandStory";
import { Newsletter, Footer } from "@/components/Newsletter";
import { QuickView } from "@/components/QuickView";
import { BagDrawer } from "@/components/BagDrawer";
import { Toast, BrandMark } from "@/components/ui";
import { brand } from "@/data/brand";
import { installScrollTriggerRefreshers } from "@/lib/motion";
import { useEffect } from "react";

function Marquee() {
  const words = ["Ski hard", "Laugh often", "Chase powder", "Life is better on the mountain", "First chair", "Fresh powder", "Good times"];
  const row = [...words, ...words];
  return (
    <div className="marquee overflow-hidden border-y border-line bg-white py-4" aria-label={brand.tagline}>
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
        {row.map((w, i) => (
          <span key={`${w}-${i}`} className="display flex items-center gap-10 text-[1.35rem] text-ink">
            {w}
            <BrandMark className="h-4 opacity-80" />
          </span>
        ))}
      </div>
    </div>
  );
}

function Overlays() {
  const { toast } = useShop();
  return (
    <>
      <QuickView />
      <BagDrawer />
      <Toast message={toast} />
    </>
  );
}

export default function App() {
  useEffect(() => installScrollTriggerRefreshers(), []);

  return (
    <ShopProvider>
      <a
        href="#shop"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-[3px] focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to shop
      </a>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <FeaturedCarousel />
        <CategoryShowcase />
        <ShopSection />
        <BrandStory />
        <Newsletter />
      </main>
      <Footer />
      <Overlays />
    </ShopProvider>
  );
}
