/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ItemDetailModal } from './components/ItemDetailModal';
import { LocationCard } from './components/LocationCard';
import { MenuSection } from './components/MenuSection';
import { OrderTrackerDrawer } from './components/OrderTrackerDrawer';
import { StickyCartBar } from './components/StickyCartBar';
import { StorySection } from './components/StorySection';
import { CAFE_INFO, INITIAL_CART, MENU_ITEMS } from './data/menu';
import { AppPage, CartItem, MenuItem, OrderStatus, PlacedOrder } from './types/cafe';

const CART_STORAGE_KEY = 'brew_bloom_cart_v2';
const ORDERS_STORAGE_KEY = 'brew_bloom_orders_v2';

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return INITIAL_CART;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_CART;
  } catch {
    return INITIAL_CART;
  }
}

function loadInitialOrders(): PlacedOrder[] {
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<AppPage>('home');
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [orders, setOrders] = useState<PlacedOrder[]>(loadInitialOrders);
  const [cartOpen, setCartOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [orders]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cart]
  );

  const cartQuantitiesByItemId = useMemo(() => {
    const map: Record<string, number> = {};
    for (const entry of cart) {
      map[entry.itemId] = (map[entry.itemId] ?? 0) + entry.quantity;
    }
    return map;
  }, [cart]);

  const bestsellerSuggestions = useMemo(
    () => MENU_ITEMS.filter((item) => item.bestseller),
    []
  );

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const navigateToPage = (page: AppPage) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToMenuOnHome = () => {
    if (activePage !== 'home' && activePage !== 'menu') {
      setActivePage('menu');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById('featured-mobile');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const addCartItem = (newEntry: CartItem) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.cartKey === newEntry.cartKey);
      if (idx === -1) return [...prev, newEntry];
      const next = [...prev];
      next[idx] = { ...next[idx], quantity: next[idx].quantity + newEntry.quantity };
      return next;
    });
    showToast(`Added ${newEntry.name} to bag`);
  };

  const handleQuickAdd = (item: MenuItem) => {
    const defaults: Record<string, string> = {};
    const optionLabels: string[] = [];
    for (const group of item.customizationGroups) {
      defaults[group.id] = group.defaultChoiceId;
      const choice = group.choices.find((c) => c.id === group.defaultChoiceId);
      if (choice) optionLabels.push(choice.label);
    }
    const optionKey = item.customizationGroups
      .map((g) => `${g.id}=${defaults[g.id]}`)
      .join('|');
    const cartKey = `${item.id}::${optionKey}::`;

    addCartItem({
      cartKey,
      itemId: item.id,
      name: item.name,
      basePrice: item.price,
      unitPrice: item.price,
      quantity: 1,
      image: item.image,
      dietaryType: item.dietaryType,
      selectedOptions: defaults,
      optionLabels,
      note: '',
    });
  };

  const handleUpdateQty = (cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartKey: string) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handlePlaceOrder = (order: PlacedOrder) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    setCartOpen(false);
    setOrdersOpen(true);
    showToast(`Order ${order.id} confirmed`);
  };

  const handleAdvanceOrderStatus = (orderId: string) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;
        const nextStatus: OrderStatus =
          order.status === 'received'
            ? 'brewing'
            : order.status === 'brewing'
              ? 'ready'
              : 'ready';
        return { ...order, status: nextStatus };
      })
    );
  };

  const handleReorder = (itemsToCopy: CartItem[]) => {
    setCart((prev) => {
      const merged = [...prev];
      for (const entry of itemsToCopy) {
        const idx = merged.findIndex((i) => i.cartKey === entry.cartKey);
        if (idx === -1) {
          merged.push({ ...entry });
        } else {
          merged[idx] = { ...merged[idx], quantity: merged[idx].quantity + entry.quantity };
        }
      }
      return merged;
    });
    setOrdersOpen(false);
    setCartOpen(true);
    showToast('Previous items added to bag');
  };

  const overlayOpen = cartOpen || ordersOpen || selectedItem !== null;

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header
        activePage={activePage}
        cartCount={cartCount}
        orderCount={orders.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenOrders={() => setOrdersOpen(true)}
        onSelectPage={navigateToPage}
      />

      <main
        key={activePage}
        className={`flex-1 flex flex-col gap-10 md:gap-16 animate-page-enter ${
          cartCount > 0 ? 'pb-24 md:pb-28' : 'pb-12 md:pb-16'
        }`}
      >
        {activePage === 'home' && (
          <>
            <HeroSection
              onOrderNow={scrollToMenuOnHome}
              onExploreMenu={() => navigateToPage('menu')}
            />

            <MenuSection
              items={MENU_ITEMS}
              cartQuantitiesByItemId={cartQuantitiesByItemId}
              heading="Bestselling & Full Menu"
              subheading="Scroll categories or search live. Tap any dish to customize."
              onQuickAdd={handleQuickAdd}
              onSelectItem={setSelectedItem}
            />

            <StorySection />

            <LocationCard onStartOrder={() => navigateToPage('menu')} />
          </>
        )}

        {activePage === 'menu' && (
          <div className="pt-6 md:pt-10 flex flex-col gap-10">
            <MenuSection
              items={MENU_ITEMS}
              cartQuantitiesByItemId={cartQuantitiesByItemId}
              heading="Digital Menu"
              subheading="All prices in INR (₹) · Freshly brewed and baked daily in Indiranagar."
              onQuickAdd={handleQuickAdd}
              onSelectItem={setSelectedItem}
            />
          </div>
        )}

        {activePage === 'story' && (
          <div className="pt-6 md:pt-10 flex flex-col gap-10 md:gap-14">
            <StorySection />
            <LocationCard onStartOrder={() => navigateToPage('menu')} />
          </div>
        )}

        {activePage === 'visit' && (
          <div className="pt-6 md:pt-10 flex flex-col gap-10 md:gap-14">
            <section className="max-w-6xl mx-auto w-full px-4 md:px-6 lg:px-8 flex flex-col gap-2">
              <h1 className="font-headline text-display-lg-mobile md:text-headline-lg text-light-primary">
                Visit Brew &amp; Bloom
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-xl">
                Stop by our sunlit Indiranagar espresso bar for morning pours, laminated viennoiserie, and quiet corners.
              </p>
            </section>
            <LocationCard onStartOrder={() => navigateToPage('menu')} />
            <StorySection />
          </div>
        )}
      </main>

      <footer
        className={`bg-light-surface-container-low border-t border-light-outline-variant/50 px-4 py-6 md:py-8 ${
          cartCount > 0 ? 'pb-24 sm:pb-8' : ''
        }`}
      >
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <p className="font-body text-body-sm text-light-on-surface-variant">
            © 2026 {CAFE_INFO.name} Café
          </p>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            {CAFE_INFO.address} · {CAFE_INFO.cityLine} · {CAFE_INFO.phone}
          </p>
        </div>
      </footer>

      {/* Floating Sticky Cart Summary */}
      <StickyCartBar
        itemCount={cartCount}
        subtotal={cartSubtotal}
        visible={!overlayOpen}
        onOpenCart={() => setCartOpen(true)}
      />

      {/* Interactive Modals & Drawers */}
      <ItemDetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onAddCustomized={addCartItem}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        suggestedItems={bestsellerSuggestions}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onQuickAdd={handleQuickAdd}
        onClearCart={handleClearCart}
        onPlaceOrder={handlePlaceOrder}
        onBrowseMenu={() => navigateToPage('menu')}
      />

      <OrderTrackerDrawer
        open={ordersOpen}
        orders={orders}
        onClose={() => setOrdersOpen(false)}
        onAdvanceStatus={handleAdvanceOrderStatus}
        onReorder={handleReorder}
      />

      {/* Non-intrusive toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary shadow-lg flex items-center gap-2 font-label text-label-md whitespace-nowrap animate-sheet-up ${
            cartCount > 0 && !overlayOpen ? 'bottom-20 sm:bottom-24' : 'bottom-5'
          }`}
        >
          <Check className="w-4 h-4 text-light-secondary-container" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
