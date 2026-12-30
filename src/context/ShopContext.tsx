import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { products, type Category, type Product } from "@/data/products";

export interface BagLine {
  key: string;
  productId: string;
  color: string;
  size: string;
  qty: number;
}

export type CategoryFilter = Category | "all" | "bruce";

interface ShopState {
  bag: BagLine[];
  bagCount: number;
  subtotal: number;
  addToBag: (product: Product, color: string, size: string, qty?: number) => void;
  updateQty: (key: string, qty: number) => void;
  removeLine: (key: string) => void;
  clearBag: () => void;
  bagOpen: boolean;
  openBag: () => void;
  closeBag: () => void;
  quickView: Product | null;
  openQuickView: (product: Product, color?: string) => void;
  closeQuickView: () => void;
  quickViewColor: string | null;
  toast: string | null;
  notify: (message: string) => void;
  categoryFilter: CategoryFilter;
  setCategoryFilter: (c: CategoryFilter) => void;
  goToShop: (c: CategoryFilter) => void;
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
}

const ShopContext = createContext<ShopState | null>(null);
const STORAGE_KEY = "powder-hound:bag:v1";

function loadBag(): BagLine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as BagLine[];
    return parsed.filter(
      (l) =>
        l && typeof l.key === "string" && products.some((p) => p.id === l.productId) && Number.isInteger(l.qty) && l.qty > 0
    );
  } catch {
    return [];
  }
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [bag, setBag] = useState<BagLine[]>(() => (typeof window === "undefined" ? [] : loadBag()));
  const [bagOpen, setBagOpen] = useState(false);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [quickViewColor, setQuickViewColor] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [menuOpen, setMenuOpen] = useState(false);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bag));
    } catch {
      /* storage optional */
    }
  }, [bag]);

  // Lock body scroll while any overlay is open.
  useEffect(() => {
    const locked = bagOpen || !!quickView || menuOpen;
    document.body.style.overflow = locked ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [bagOpen, quickView, menuOpen]);

  const notify = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const addToBag = useCallback(
    (product: Product, color: string, size: string, qty = 1) => {
      const key = `${product.id}|${color}|${size}`;
      setBag((prev) => {
        const existing = prev.find((l) => l.key === key);
        if (existing) return prev.map((l) => (l.key === key ? { ...l, qty: Math.min(99, l.qty + qty) } : l));
        return [...prev, { key, productId: product.id, color, size, qty }];
      });
      notify(`${product.name} · ${color} · ${size} added to bag`);
    },
    [notify]
  );

  const updateQty = useCallback((key: string, qty: number) => {
    setBag((prev) => (qty <= 0 ? prev.filter((l) => l.key !== key) : prev.map((l) => (l.key === key ? { ...l, qty: Math.min(99, qty) } : l))));
  }, []);

  const removeLine = useCallback((key: string) => setBag((prev) => prev.filter((l) => l.key !== key)), []);
  const clearBag = useCallback(() => setBag([]), []);

  const openQuickView = useCallback((product: Product, color?: string) => {
    setQuickView(product);
    setQuickViewColor(color ?? null);
  }, []);
  const closeQuickView = useCallback(() => setQuickView(null), []);

  const goToShop = useCallback((c: CategoryFilter) => {
    setCategoryFilter(c);
    setMenuOpen(false);
    requestAnimationFrame(() => {
      document.getElementById("shop")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  const { bagCount, subtotal } = useMemo(() => {
    let count = 0;
    let total = 0;
    for (const line of bag) {
      const p = products.find((x) => x.id === line.productId);
      if (!p) continue;
      count += line.qty;
      total += p.price * line.qty;
    }
    return { bagCount: count, subtotal: total };
  }, [bag]);

  const value: ShopState = {
    bag,
    bagCount,
    subtotal,
    addToBag,
    updateQty,
    removeLine,
    clearBag,
    bagOpen,
    openBag: () => {
      setMenuOpen(false);
      setBagOpen(true);
    },
    closeBag: () => setBagOpen(false),
    quickView,
    openQuickView,
    closeQuickView,
    quickViewColor,
    toast,
    notify,
    categoryFilter,
    setCategoryFilter,
    goToShop,
    menuOpen,
    setMenuOpen,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used within ShopProvider");
  return ctx;
}
