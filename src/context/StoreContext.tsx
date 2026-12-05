import React, { createContext, useContext, useEffect, useState } from 'react';
import { type GarmentSize, type Product, PRODUCTS } from '../data/products';

export interface CartItem {
  productId: string;
  size: GarmentSize;
  quantity: number;
}

interface ToastMessage {
  id: number;
  text: string;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  activeProduct: Product | null;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isSizeGuideOpen: boolean;
  toasts: ToastMessage[];
  cartCount: number;
  cartSubtotal: number;
  cartMrpSavings: number;
  addToCart: (product: Product, size: GarmentSize, openDrawer?: boolean) => void;
  updateQuantity: (productId: string, size: GarmentSize, delta: number) => void;
  removeFromCart: (productId: string, size: GarmentSize) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  openProductModal: (product: Product) => void;
  closeProductModal: () => void;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setSizeGuideOpen: (open: boolean) => void;
  notify: (text: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_KEY = 'legavyne_bag_v1';
const WISHLIST_KEY = 'legavyne_wishlist_v1';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isCartOpen, setCartOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isSizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore storage quota errors
    }
  }, [wishlist]);

  const notify = (text: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-2), { id, text }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  };

  const addToCart = (product: Product, size: GarmentSize, openDrawer = true) => {
    setCart((prev) => {
      const idx = prev.findIndex((item) => item.productId === product.id && item.size === size);
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        return next;
      }
      return [...prev, { productId: product.id, size, quantity: 1 }];
    });
    notify(`Added ${product.name} (${size}) to bag`);
    if (openDrawer) setCartOpen(true);
  };

  const updateQuantity = (productId: string, size: GarmentSize, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId: string, size: GarmentSize) => {
    setCart((prev) => prev.filter((item) => !(item.productId === productId && item.size === size)));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        notify(`Removed ${product?.name ?? 'piece'} from saved looks`);
        return prev.filter((id) => id !== productId);
      }
      notify(`Saved ${product?.name ?? 'piece'} to wishlist`);
      return [...prev, productId];
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const cartSubtotal = cart.reduce((acc, item) => {
    const p = PRODUCTS.find((prod) => prod.id === item.productId);
    return acc + (p ? p.price * item.quantity : 0);
  }, 0);

  const cartMrpSavings = cart.reduce((acc, item) => {
    const p = PRODUCTS.find((prod) => prod.id === item.productId);
    if (!p || !p.mrp || p.mrp <= p.price) return acc;
    return acc + (p.mrp - p.price) * item.quantity;
  }, 0);

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        activeProduct,
        isCartOpen,
        isSearchOpen,
        isSizeGuideOpen,
        toasts,
        cartCount,
        cartSubtotal,
        cartMrpSavings,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isWishlisted,
        openProductModal: setActiveProduct,
        closeProductModal: () => setActiveProduct(null),
        setCartOpen,
        setSearchOpen,
        setSizeGuideOpen,
        notify,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
