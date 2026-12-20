import { useState } from 'react';
import { Flower2, Menu, ShoppingBag, X } from 'lucide-react';
import { CAFE_INFO } from '../data/menu';
import { AppPage } from '../types/cafe';

interface HeaderProps {
  activePage: AppPage;
  cartCount: number;
  orderCount: number;
  onOpenCart: () => void;
  onOpenOrders: () => void;
  onSelectPage: (page: AppPage) => void;
}

const NAV_ITEMS: { id: AppPage; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'story', label: 'Our Story' },
  { id: 'visit', label: 'Visit' },
];

export function Header({
  activePage,
  cartCount,
  orderCount,
  onOpenCart,
  onOpenOrders,
  onSelectPage,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (page: AppPage) => {
    setMobileMenuOpen(false);
    onSelectPage(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-light-surface/92 backdrop-blur-md border-b border-light-outline-variant/50">
      <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Left: Hamburger (mobile) + Brand mark */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 -ml-2 rounded-full text-light-primary hover:bg-light-surface-container-low focus-visible:outline-2 focus-visible:outline-light-secondary transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-[22px] h-[22px]" aria-hidden="true" />
            ) : (
              <Menu className="w-[22px] h-[22px]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-secondary rounded-full cursor-pointer"
          >
            <span className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <Flower2 className="w-4 h-4" strokeWidth={1.9} aria-hidden="true" />
            </span>
            <span className="font-headline text-title-lg text-light-primary tracking-tight">
              {CAFE_INFO.name}
            </span>
          </button>
        </div>

        {/* Center: Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-body-sm font-title font-bold text-light-on-surface-variant"
        >
          {NAV_ITEMS.map((nav) => {
            const isActive = activePage === nav.id;
            return (
              <button
                key={nav.id}
                type="button"
                onClick={() => handleLinkClick(nav.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-secondary rounded ${
                  isActive ? 'text-light-primary' : 'hover:text-light-primary'
                }`}
              >
                {nav.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-light-secondary"
                  />
                )}
              </button>
            );
          })}
          {orderCount > 0 && (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenOrders();
              }}
              className="whitespace-nowrap shrink-0 text-light-secondary hover:text-light-primary transition-colors py-1 cursor-pointer tabular-nums"
            >
              Orders ({orderCount})
            </button>
          )}
        </nav>

        {/* Right: Shopping Bag */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Shopping cart with ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
            className="relative inline-flex items-center justify-center w-11 h-11 md:w-auto md:px-4 md:gap-2 rounded-full bg-light-surface-container-low text-light-primary hover:bg-light-surface-container active:scale-[0.98] transition-all focus-visible:outline-2 focus-visible:outline-light-secondary cursor-pointer"
          >
            <ShoppingBag className="w-[20px] h-[20px]" strokeWidth={1.85} aria-hidden="true" />
            <span className="hidden md:inline font-label text-label-lg whitespace-nowrap">
              Bag
            </span>
            <span className="absolute -top-0.5 -right-0.5 md:static min-w-5 h-5 px-1.5 rounded-full bg-light-secondary text-light-on-secondary text-label-sm font-label flex items-center justify-center tabular-nums leading-none">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-light-surface-container-low border-b border-light-outline-variant/60 px-4 py-3 flex flex-col gap-1 animate-fade-in"
        >
          {NAV_ITEMS.map((nav) => {
            const isActive = activePage === nav.id;
            return (
              <button
                key={nav.id}
                type="button"
                onClick={() => handleLinkClick(nav.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-left font-label text-label-lg py-2.5 px-3 rounded-xl transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-light-surface-container text-light-primary'
                    : 'text-light-on-surface-variant hover:bg-light-surface-container/70 hover:text-light-primary'
                }`}
              >
                {nav.label}
              </button>
            );
          })}
          {orderCount > 0 && (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenOrders();
              }}
              className="text-left font-label text-label-lg text-light-secondary py-2.5 px-3 rounded-xl hover:bg-light-surface-container/70 cursor-pointer tabular-nums"
            >
              My Orders ({orderCount})
            </button>
          )}
        </nav>
      )}
    </header>
  );
}
