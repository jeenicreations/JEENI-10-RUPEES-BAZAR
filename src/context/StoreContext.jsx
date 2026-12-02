import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { BRAND } from '../constants/brand';

const StoreContext = createContext(null);

const CART_STORAGE_KEY = 'jeeni_bazaar_cart_v1';

const FALLBACK_PRODUCTS = [
  {
    id: 'coconut-oil',
    name: 'Coconut Oil',
    price: 10,
    category: 'Hair & Skin Care',
    packagingLabel: 'Original Coconut Oil Pack',
    description: 'Pure coconut oil mini pack for everyday hair nourishment, massage, and skin care.',
    image: '/images/products/coconut-oil.png',
    stock: 120,
    active: true,
  },
  {
    id: 'parachute-oil',
    name: 'Parachute Oil',
    price: 10,
    category: 'Hair Care',
    packagingLabel: 'Original Parachute Blue Bottle',
    description: 'Original Parachute 100% Pure Coconut Oil in its recognizable classic blue bottle.',
    image: '/images/products/parachute-oil.png',
    stock: 150,
    active: true,
  },
  {
    id: 'ponds-powder',
    name: 'Ponds Powder',
    price: 10,
    category: 'Personal Care',
    packagingLabel: "Original POND'S Container",
    description: "Original POND'S Dreamflower fragrant talcum powder mini pack for fresh all-day comfort.",
    image: '/images/products/ponds-powder.jpg',
    stock: 100,
    active: true,
  },
  {
    id: 'ear-buds',
    name: 'Pure Cotton Ear Buds Swabs – Ear Cleaning Picks',
    price: 10,
    category: 'Daily Hygiene',
    packagingLabel: 'Double-Tipped Cotton Swabs Pack',
    description: 'Soft, hygienic pure white cotton ear buds with gentle cotton tips on both ends.',
    image: '/images/products/ear-buds.png',
    stock: 200,
    active: true,
  },
  {
    id: 'himalaya-face-wash',
    name: 'Himalaya Face Wash',
    price: 10,
    category: 'Skin Care',
    packagingLabel: 'Original Himalaya Neem Tube',
    description: 'Original Himalaya Purifying Neem Face Wash in the signature green and white tube.',
    image: '/images/products/himalaya-face-wash.jpg',
    stock: 110,
    active: true,
  },
  {
    id: 'katukka',
    name: 'Katukka',
    price: 10,
    category: 'Traditional & Herbal',
    packagingLabel: 'Authentic Katukka Pack',
    description: 'Authentic Katukka (Haritaki / Kadukkai) traditional herbal essential packed fresh.',
    image: '/images/products/katukka.jpg',
    stock: 90,
    active: true,
  },
  {
    id: 'kukkam',
    name: 'Kukkam',
    price: 10,
    category: 'Pooja & Daily Essentials',
    packagingLabel: 'Authentic Kukkam Pack',
    description: 'Traditional auspicious Kukkam (Kumkum) pack for daily pooja and household rituals.',
    image: '/images/products/kukkam.png',
    stock: 180,
    active: true,
  },
  {
    id: 'comb',
    name: 'Comb',
    price: 10,
    category: 'Grooming',
    packagingLabel: 'Complete Hair Comb',
    description: 'Sturdy, smooth-tooth everyday hair styling comb gentle on scalp and suitable for all hair types.',
    image: '/images/products/comb.jpg',
    stock: 160,
    active: true,
  },
];

const DEFAULT_SETTINGS = {
  deliveryCharge: 40,
  deliveryNote: 'Standard Packaging & Delivery Charge (Ongole & Across India)',
  storeName: BRAND.name,
  tagline: BRAND.tagline,
  founder: BRAND.founder,
  location: BRAND.location,
  whatsappNumber: BRAND.whatsappDisplay,
  whatsappLink: BRAND.whatsappUrl,
  instagramLink: BRAND.instagramUrl,
};

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(FALLBACK_PRODUCTS);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loadingStore, setLoadingStore] = useState(true);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [];
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  const refreshStoreData = useCallback(async () => {
    try {
      const [prodRes, setRes] = await Promise.all([
        fetch('/api/products'),
        fetch('/api/settings'),
      ]);
      if (prodRes.ok) {
        const prodJson = await prodRes.json();
        if (Array.isArray(prodJson.products) && prodJson.products.length > 0) {
          setProducts(prodJson.products);
        }
      }
      if (setRes.ok) {
        const setJson = await setRes.json();
        if (setJson.settings) {
          setSettings((prev) => ({ ...prev, ...setJson.settings }));
        }
      }
    } catch {
      // keep fallback store data if API unavailable
    } finally {
      setLoadingStore(false);
    }
  }, []);

  useEffect(() => {
    refreshStoreData();
  }, [refreshStoreData]);

  const addToCart = useCallback(
    (product, quantity = 1, openDrawer = false) => {
      const qty = Math.max(1, Number(quantity) || 1);
      if (product.stock <= 0 || product.active === false) {
        showToast(`${product.name} is currently out of stock.`, 'error');
        return;
      }
      setCart((prev) => {
        const existing = prev.find((item) => item.productId === product.id);
        if (existing) {
          const nextQty = Math.min(product.stock, existing.quantity + qty);
          return prev.map((item) =>
            item.productId === product.id ? { ...item, quantity: nextQty } : item
          );
        }
        return [
          ...prev,
          {
            productId: product.id,
            quantity: Math.min(product.stock, qty),
          },
        ];
      });
      showToast(`Added ${qty} × ${product.name} to cart`);
      if (openDrawer) {
        setCartOpen(true);
      }
    },
    [showToast]
  );

  const updateCartQuantity = useCallback((productId, nextQty) => {
    const qty = Number(nextQty);
    if (Number.isNaN(qty) || qty <= 0) {
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity: Math.min(100, qty) } : item
      )
    );
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartItems = useMemo(() => {
    return cart
      .map((entry) => {
        const product = products.find((p) => p.id === entry.productId);
        if (!product) return null;
        return {
          ...product,
          productId: product.id,
          unitPrice: product.price,
          quantity: entry.quantity,
          lineTotal: product.price * entry.quantity,
        };
      })
      .filter(Boolean);
  }, [cart, products]);

  const totalQuantity = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.lineTotal, 0),
    [cartItems]
  );

  const deliveryCharge = Number(settings.deliveryCharge ?? 40);
  const finalTotal = cartItems.length > 0 ? subtotal + deliveryCharge : 0;

  const value = {
    products,
    settings,
    loadingStore,
    refreshStoreData,
    cartItems,
    totalQuantity,
    subtotal,
    deliveryCharge,
    finalTotal,
    cartOpen,
    setCartOpen,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    toast,
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
