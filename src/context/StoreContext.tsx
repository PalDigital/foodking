import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { SAMPLE_TRACKED_ORDER, TESTIMONIALS } from '../data/catalog';
import { CartItem, OrderRecord, Product, Reservation, Testimonial } from '../types';

interface ToastMessage {
  id: number;
  text: string;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  orders: OrderRecord[];
  reservations: Reservation[];
  testimonials: Testimonial[];
  isCartOpen: boolean;
  isSearchOpen: boolean;
  newsletterSubscribed: boolean;
  toast: ToastMessage | null;
  cartCount: number;
  cartSubtotal: number;
  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  addToCart: (product: Product, quantity?: number, portion?: string) => void;
  removeFromCart: (productId: string, portion?: string) => void;
  updateQuantity: (productId: string, portion: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  isWishlisted: (productId: string) => boolean;
  placeOrder: (order: Omit<OrderRecord, 'orderId' | 'status' | 'createdAt' | 'estimatedMinutes'>) => OrderRecord;
  findOrder: (orderId: string) => OrderRecord | undefined;
  addReservation: (res: Omit<Reservation, 'id' | 'createdAt'>) => Reservation;
  addTestimonial: (t: Omit<Testimonial, 'id' | 'initials'>) => void;
  subscribeNewsletter: (email: string) => void;
  showToast: (text: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const STORAGE_KEYS = {
  CART: 'foodking_cart_v1',
  WISHLIST: 'foodking_wishlist_v1',
  ORDERS: 'foodking_orders_v1',
  RESERVATIONS: 'foodking_reservations_v1',
  TESTIMONIALS: 'foodking_testimonials_v1',
  NEWSLETTER: 'foodking_newsletter_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(STORAGE_KEYS.CART, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.WISHLIST, [])
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStorage<OrderRecord[]>(STORAGE_KEYS.ORDERS, [SAMPLE_TRACKED_ORDER])
  );
  const [reservations, setReservations] = useState<Reservation[]>(() =>
    readStorage<Reservation[]>(STORAGE_KEYS.RESERVATIONS, [])
  );
  const [testimonials, setTestimonials] = useState<Testimonial[]>(() =>
    readStorage<Testimonial[]>(STORAGE_KEYS.TESTIMONIALS, TESTIMONIALS)
  );
  const [newsletterSubscribed, setNewsletterSubscribed] = useState<boolean>(() =>
    readStorage<boolean>(STORAGE_KEYS.NEWSLETTER, false)
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.RESERVATIONS, JSON.stringify(reservations));
    } catch {
      // ignore
    }
  }, [reservations]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.TESTIMONIALS, JSON.stringify(testimonials));
    } catch {
      // ignore
    }
  }, [testimonials]);

  const showToast = (text: string) => {
    const id = Date.now();
    setToast({ id, text });
    window.setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr));
    }, 3000);
  };

  const addToCart = (product: Product, quantity = 1, portion?: string) => {
    const chosenPortion = portion || product.portions[0] || 'Standard';
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedPortion === chosenPortion
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [...prev, { product, quantity, selectedPortion: chosenPortion }];
    });
    showToast(`Added ${product.name} to cart`);
  };

  const removeFromCart = (productId: string, portion?: string) => {
    setCart((prev) =>
      prev.filter((item) =>
        portion
          ? !(item.product.id === productId && item.selectedPortion === portion)
          : item.product.id !== productId
      )
    );
  };

  const updateQuantity = (productId: string, portion: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, portion);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.selectedPortion === portion
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.includes(product.id);
      const next = exists ? prev.filter((id) => id !== product.id) : [...prev, product.id];
      showToast(exists ? `Removed ${product.name} from wishlist` : `Saved ${product.name} to wishlist`);
      return next;
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const placeOrder = (
    orderInput: Omit<OrderRecord, 'orderId' | 'status' | 'createdAt' | 'estimatedMinutes'>
  ): OrderRecord => {
    const randomNum = Math.floor(1050 + Math.random() * 8900);
    const newOrder: OrderRecord = {
      ...orderInput,
      orderId: `FK-${randomNum}`,
      status: 'Preparing',
      createdAt: new Date().toISOString(),
      estimatedMinutes: 28,
    };
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const findOrder = (orderId: string) => {
    const normalized = orderId.trim().toUpperCase();
    return orders.find((o) => o.orderId.toUpperCase() === normalized);
  };

  const addReservation = (resInput: Omit<Reservation, 'id' | 'createdAt'>): Reservation => {
    const record: Reservation = {
      ...resInput,
      id: `RES-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
    };
    setReservations((prev) => [record, ...prev]);
    showToast('Table reservation confirmed!');
    return record;
  };

  const addTestimonial = (input: Omit<Testimonial, 'id' | 'initials'>) => {
    const parts = input.name.trim().split(/\s+/);
    const initials = parts
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() || '')
      .join('');
    const newTestimonial: Testimonial = {
      ...input,
      id: `test-${Date.now()}`,
      initials: initials || 'FK',
    };
    setTestimonials((prev) => [newTestimonial, ...prev]);
    showToast('Thank you for sharing your review!');
  };

  const subscribeNewsletter = (_email: string) => {
    setNewsletterSubscribed(true);
    try {
      localStorage.setItem(STORAGE_KEYS.NEWSLETTER, 'true');
    } catch {
      // ignore
    }
    showToast('Subscribed to FoodKing updates!');
  };

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart]
  );

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        orders,
        reservations,
        testimonials,
        isCartOpen,
        isSearchOpen,
        newsletterSubscribed,
        toast,
        cartCount,
        cartSubtotal,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        openSearch: () => setIsSearchOpen(true),
        closeSearch: () => setIsSearchOpen(false),
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isWishlisted,
        placeOrder,
        findOrder,
        addReservation,
        addTestimonial,
        subscribeNewsletter,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
