import { Sun } from 'lucide-react';
import { CAFE_INFO, HERO_IMAGE } from '../data/menu';
import { CafeImage } from './CafeImage';

interface HeroSectionProps {
  onOrderNow: () => void;
  onExploreMenu: () => void;
}

export function HeroSection({ onOrderNow, onExploreMenu }: HeroSectionProps) {
  return (
    <section
      id="hero-mobile"
      className="max-w-6xl mx-auto w-full px-4 md:px-6 lg:px-8 pt-5 md:pt-10 lg:pt-14"
    >
      <div className="flex flex-col lg:grid lg:grid-cols-12 lg:items-center gap-5 lg:gap-12">
        {/* Hero Image — Top on mobile (faithful to Stitch), Right on desktop */}
        <div className="lg:col-span-6 lg:order-2">
          <div className="rounded-xl overflow-hidden aspect-[4/3] bg-light-surface-container shadow-sm">
            <CafeImage
              src={HERO_IMAGE}
              alt="Artisan rosetta latte and flaky croissant"
              category="espresso"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Hero Copy — Bottom on mobile (faithful to Stitch), Left on desktop */}
        <div className="lg:col-span-6 lg:order-1 flex flex-col items-start gap-3 md:gap-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container">
            <Sun className="w-3.5 h-3.5" strokeWidth={2.1} aria-hidden="true" />
            <span className="font-label text-label-sm">{CAFE_INFO.openBadge}</span>
          </span>

          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-primary text-balance">
            {CAFE_INFO.tagline}
          </h1>

          <p className="font-body text-body-md md:text-[18px] md:leading-[28px] text-light-on-surface-variant text-pretty max-w-xl">
            Small-batch espresso, laminated morning pastries, and seasonal plates crafted fresh daily.
          </p>

          <div className="w-full sm:w-auto grid grid-cols-2 sm:flex gap-3 pt-1 md:pt-2">
            <button
              type="button"
              onClick={onOrderNow}
              className="inline-flex items-center justify-center min-h-[46px] px-5 sm:px-7 py-3 rounded-full bg-light-primary text-light-on-primary shadow-sm hover:bg-light-primary-container active:scale-[0.99] transition-all whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
            >
              <span className="font-label text-label-lg">Order Now</span>
            </button>
            <button
              type="button"
              onClick={onExploreMenu}
              className="inline-flex items-center justify-center min-h-[46px] px-5 sm:px-7 py-3 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container-low active:scale-[0.99] transition-all whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
            >
              <span className="font-label text-label-lg">Explore Menu</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
