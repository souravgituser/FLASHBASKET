import React, { createContext, useContext, useState, useMemo, useCallback, useEffect } from 'react';
import {
  DELIVERY_LOCATIONS,
  DeliveryLocation,
  PRODUCTS,
  Product,
} from '../data/catalog';

export type ViewRoute =
  | 'storefront'
  | 'orders'
  | 'profile'
  | 'membership'
  | 'help'
  | 'payment'
  | 'confirmation';

export interface CartLine {
  product: Product;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  placedAt: string;
  status: 'On Way' | 'Delivered';
  etaText: string;
  riderName: string;
  riderVehicle: string;
  otp: string;
  address: string;
  darkstoreName: string;
  paymentMethod: string;
  instructions?: string;
  items: { name: string; weight: string; quantity: number; price: number }[];
  subtotal: number;
  handlingFee: number;
  deliveryFee: number;
  discount: number;
  total: number;
}

interface StoreContextValue {
  activeView: ViewRoute;
  setActiveView: (v: ViewRoute) => void;
  selectedCategory: string | null;
  setSelectedCategory: (catId: string | null) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedLocation: DeliveryLocation;
  setSelectedLocation: (loc: DeliveryLocation) => void;
  cart: Record<string, number>;
  cartLines: CartLine[];
  totalItemsCount: number;
  itemsSubtotal: number;
  handlingFee: number;
  deliveryFee: number;
  couponCode: string | null;
  couponDiscount: number;
  grandTotal: number;
  addToCart: (productId: string) => void;
  decrementFromCart: (productId: string) => void;
  applyCoupon: (code: string) => void;
  removeCoupon: () => void;
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  isTrackingOpen: boolean;
  setTrackingOpen: (open: boolean) => void;
  isLocationModalOpen: boolean;
  setLocationModalOpen: (open: boolean) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  hasFlashPlus: boolean;
  activateFlashPlus: () => void;
  orders: OrderRecord[];
  activeOrder: OrderRecord | null;
  confirmedOrder: OrderRecord | null;
  placeOrder: (paymentMethod?: string, instructions?: string) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const INITIAL_CART: Record<string, number> = {};

const INITIAL_ORDERS: OrderRecord[] = [];

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeView, setActiveView] = useState<ViewRoute>('storefront');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState<DeliveryLocation>(DELIVERY_LOCATIONS[0]);
  const [cart, setCart] = useState<Record<string, number>>(INITIAL_CART);
  const [couponCode, setCouponCode] = useState<string | null>(null);
  const [isCartOpen, setCartOpen] = useState(false);
  const [isTrackingOpen, setTrackingOpen] = useState(false);
  const [isLocationModalOpen, setLocationModalOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [hasFlashPlus, setHasFlashPlus] = useState(false);
  const [orders, setOrders] = useState<OrderRecord[]>(INITIAL_ORDERS);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  const productMap = useMemo(() => {
    const map = new Map<string, Product>();
    PRODUCTS.forEach((p) => map.set(p.id, p));
    return map;
  }, []);

  const cartLines: CartLine[] = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const product = productMap.get(id);
        return product ? { product, quantity: qty } : null;
      })
      .filter((line): line is CartLine => line !== null);
  }, [cart, productMap]);

  const totalItemsCount = useMemo(
    () => cartLines.reduce((acc, l) => acc + l.quantity, 0),
    [cartLines]
  );

  const itemsSubtotal = useMemo(
    () => cartLines.reduce((acc, l) => acc + l.product.price * l.quantity, 0),
    [cartLines]
  );

  const handlingFee = totalItemsCount > 0 ? 15 : 0;
  const freeDeliveryThreshold = 520;
  const deliveryFee =
    totalItemsCount === 0 || hasFlashPlus || itemsSubtotal >= freeDeliveryThreshold ? 0 : 33;

  const couponDiscount = useMemo(() => {
    if (!couponCode || itemsSubtotal === 0) return 0;
    const code = couponCode.toUpperCase();
    if (code === 'GELATOFREE') return Math.min(75, itemsSubtotal);
    if (code === 'FLASHFIRST') return Math.min(50, itemsSubtotal);
    return Math.min(40, itemsSubtotal);
  }, [couponCode, itemsSubtotal]);

  const grandTotal = Math.max(0, itemsSubtotal + handlingFee + deliveryFee - couponDiscount);

  const addToCart = useCallback(
    (productId: string) => {
      const product = productMap.get(productId);
      setCart((prev) => ({
        ...prev,
        [productId]: (prev[productId] || 0) + 1,
      }));
      if (product) {
        showToast(`⚡ Added ${product.name} (₹${product.price}) • Cart updated`);
      }
    },
    [productMap, showToast]
  );

  const decrementFromCart = useCallback(
    (productId: string) => {
      const product = productMap.get(productId);
      setCart((prev) => {
        const current = prev[productId] || 0;
        if (current <= 1) {
          const next = { ...prev };
          delete next[productId];
          return next;
        }
        return { ...prev, [productId]: current - 1 };
      });
      if (product) {
        showToast(`Updated ${product.name} in basket`);
      }
    },
    [productMap, showToast]
  );

  const applyCoupon = useCallback(
    (code: string) => {
      const trimmed = code.trim().toUpperCase();
      if (!trimmed) return;
      setCouponCode(trimmed);
      const disc = trimmed === 'GELATOFREE' ? 75 : trimmed === 'FLASHFIRST' ? 50 : 40;
      showToast(`🎉 Coupon "${trimmed}" applied! Saved ₹${disc}`);
    },
    [showToast]
  );

  const removeCoupon = useCallback(() => {
    setCouponCode(null);
    showToast('Coupon removed');
  }, [showToast]);

  const activateFlashPlus = useCallback(() => {
    setHasFlashPlus(true);
    showToast('⚡ FLASH+ Pass activated! Free delivery unlocked on all orders.');
  }, [showToast]);

  const activeOrder = useMemo(
    () => orders.find((o) => o.status === 'On Way') || null,
    [orders]
  );

  const placeOrder = useCallback(
    (paymentMethod = 'UPI • Google Pay', instructions?: string) => {
      if (cartLines.length === 0) {
        showToast('Add at least 1 item to place an order');
        return;
      }
      const newId = `FB-${Math.floor(8900 + Math.random() * 900)}`;
      const newOtp = String(Math.floor(1000 + Math.random() * 9000));
      const newOrder: OrderRecord = {
        id: newId,
        placedAt: 'Just now',
        status: 'On Way',
        etaText: `In ${selectedLocation.etaMins} Mins`,
        riderName: 'Suresh K.',
        riderVehicle: 'EV-104',
        otp: newOtp,
        address: selectedLocation.area,
        darkstoreName: selectedLocation.darkstoreName,
        paymentMethod,
        instructions,
        items: cartLines.map((l) => ({
          name: l.product.name,
          weight: l.product.weight,
          quantity: l.quantity,
          price: l.product.price,
        })),
        subtotal: itemsSubtotal,
        handlingFee,
        deliveryFee,
        discount: couponDiscount,
        total: grandTotal,
      };

      setOrders((prev) => [
        newOrder,
        ...prev.map((o) =>
          o.status === 'On Way'
            ? { ...o, status: 'Delivered' as const, etaText: 'Delivered in 9 mins' }
            : o
        ),
      ]);
      setConfirmedOrder(newOrder);
      setCart({});
      setCouponCode(null);
      setCartOpen(false);
      setActiveView('confirmation');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showToast(`🎉 Order #${newId} confirmed! Packing at ${selectedLocation.darkstoreName}.`);
    },
    [
      cartLines,
      couponDiscount,
      deliveryFee,
      grandTotal,
      handlingFee,
      itemsSubtotal,
      selectedLocation,
      showToast,
    ]
  );

  return (
    <StoreContext.Provider
      value={{
        activeView,
        setActiveView,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        selectedLocation,
        setSelectedLocation,
        cart,
        cartLines,
        totalItemsCount,
        itemsSubtotal,
        handlingFee,
        deliveryFee,
        couponCode,
        couponDiscount,
        grandTotal,
        addToCart,
        decrementFromCart,
        applyCoupon,
        removeCoupon,
        isCartOpen,
        setCartOpen,
        isTrackingOpen,
        setTrackingOpen,
        isLocationModalOpen,
        setLocationModalOpen,
        quickViewProduct,
        setQuickViewProduct,
        hasFlashPlus,
        activateFlashPlus,
        orders,
        activeOrder,
        confirmedOrder,
        placeOrder,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
