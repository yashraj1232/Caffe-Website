import { useEffect, useMemo, useRef, useState } from 'react';
import { Plus, Search, SlidersHorizontal, X } from 'lucide-react';
import { formatCurrency, MENU_CATEGORIES } from '../data/menu';
import { DietaryType, MenuCategory, MenuItem } from '../types/cafe';
import { CafeImage } from './CafeImage';
import { DietaryMark } from './DietaryMark';

interface MenuSectionProps {
  items: MenuItem[];
  cartQuantitiesByItemId: Record<string, number>;
  initialCategory?: MenuCategory;
  heading?: string;
  subheading?: string;
  onQuickAdd: (item: MenuItem) => void;
  onSelectItem: (item: MenuItem) => void;
}

export function MenuSection({
  items,
  cartQuantitiesByItemId,
  initialCategory = 'all',
  heading = 'Our Digital Menu',
  subheading = 'Tap any dish to customize cup size, milk, sweetness, or warmth.',
  onQuickAdd,
  onSelectItem,
}: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>(initialCategory);
  const [dietFilter, setDietFilter] = useState<'all' | DietaryType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoadingCategory, setIsLoadingCategory] = useState(false);
  const categoryTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    return () => {
      if (categoryTimerRef.current !== null) {
        window.clearTimeout(categoryTimerRef.current);
      }
    };
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<MenuCategory, number> = {
      all: items.length,
      espresso: 0,
      botanicals: 0,
      bakery: 0,
      plates: 0,
    };
    for (const item of items) {
      counts[item.category] += 1;
    }
    return counts;
  }, [items]);

  const handleCategoryChange = (nextCategory: MenuCategory) => {
    if (nextCategory === selectedCategory) return;
    setIsLoadingCategory(true);
    setSelectedCategory(nextCategory);
    if (categoryTimerRef.current !== null) {
      window.clearTimeout(categoryTimerRef.current);
    }
    categoryTimerRef.current = window.setTimeout(() => {
      setIsLoadingCategory(false);
    }, 180);
  };

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      if (dietFilter !== 'all' && item.dietaryType !== dietFilter) {
        return false;
      }
      if (query) {
        const haystack =
          `${item.name} ${item.description} ${item.categoryLabel} ${item.dietary.join(' ')} ${item.tastingNotes.join(' ')}`.toLowerCase();
        return haystack.includes(query);
      }
      return true;
    });
  }, [items, selectedCategory, dietFilter, searchQuery]);

  const hasActiveFilters =
    selectedCategory !== 'all' || dietFilter !== 'all' || searchQuery.trim().length > 0;

  const resetFilters = () => {
    setSelectedCategory('all');
    setDietFilter('all');
    setSearchQuery('');
  };

  return (
    <section
      id="featured-mobile"
      aria-labelledby="menu-section-heading"
      className="max-w-6xl mx-auto w-full px-4 md:px-6 lg:px-8 flex flex-col gap-5 md:gap-6"
    >
      {/* Section Heading */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div className="flex flex-col gap-1">
          <h2
            id="menu-section-heading"
            className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary"
          >
            {heading}
          </h2>
          <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant">
            {subheading}
          </p>
        </div>

        <p
          aria-live="polite"
          className="font-label text-label-md text-light-secondary tabular-nums whitespace-nowrap shrink-0"
        >
          {filteredItems.length} {filteredItems.length === 1 ? 'dish' : 'dishes'} shown
        </p>
      </div>

      {/* Horizontal Scrollable Menu Categories */}
      <div
        role="tablist"
        aria-label="Filter menu by category"
        className="flex items-center gap-2 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 pb-1"
      >
        {MENU_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleCategoryChange(cat.id)}
              className={`snap-start inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-full font-label text-label-md whitespace-nowrap shrink-0 border transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary ${
                active
                  ? 'bg-light-primary text-light-on-primary border-light-primary shadow-sm'
                  : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant/60 hover:bg-light-surface-container-low hover:text-light-primary'
              }`}
            >
              <span>{cat.label}</span>
              <span
                className={`text-[11px] tabular-nums ${
                  active ? 'text-light-on-primary-container' : 'text-light-outline'
                }`}
              >
                {categoryCounts[cat.id]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Live Search + Veg / Non-Veg Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search
            className="w-4 h-4 text-light-outline absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search espresso, croissant, matcha…"
            aria-label="Search menu items"
            className="w-full h-11 pl-10 pr-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/75 font-body text-body-sm text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search query"
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-light-outline hover:text-light-primary hover:bg-light-surface-container-low cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Veg / Non-Veg Segmented Control */}
        <div
          role="group"
          aria-label="Filter by dietary preference"
          className="inline-flex items-center gap-1 p-1 rounded-full bg-light-surface-container-low border border-light-outline-variant/50 self-start sm:self-auto"
        >
          <button
            type="button"
            aria-pressed={dietFilter === 'all'}
            onClick={() => setDietFilter('all')}
            className={`px-3.5 h-9 rounded-full font-label text-label-md transition-colors whitespace-nowrap cursor-pointer ${
              dietFilter === 'all'
                ? 'bg-light-surface-container-lowest text-light-primary shadow-sm'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            All
          </button>
          <button
            type="button"
            aria-pressed={dietFilter === 'veg'}
            onClick={() => setDietFilter(dietFilter === 'veg' ? 'all' : 'veg')}
            className={`inline-flex items-center gap-1.5 px-3.5 h-9 rounded-full font-label text-label-md transition-colors whitespace-nowrap cursor-pointer ${
              dietFilter === 'veg'
                ? 'bg-light-tertiary-container text-light-on-tertiary-container shadow-sm'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            <DietaryMark type="veg" size="sm" />
            <span>Veg</span>
          </button>
          <button
            type="button"
            aria-pressed={dietFilter === 'non-veg'}
            onClick={() => setDietFilter(dietFilter === 'non-veg' ? 'all' : 'non-veg')}
            className={`inline-flex items-center gap-1.5 px-3.5 h-9 rounded-full font-label text-label-md transition-colors whitespace-nowrap cursor-pointer ${
              dietFilter === 'non-veg'
                ? 'bg-light-error-container text-light-on-error-container shadow-sm'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            <DietaryMark type="non-veg" size="sm" />
            <span>Non-Veg</span>
          </button>
        </div>
      </div>

      {/* Loading Skeleton State */}
      {isLoadingCategory ? (
        <div
          aria-busy="true"
          aria-label="Loading menu items"
          className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5"
        >
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/40 p-3.5 md:p-4 flex gap-4"
            >
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-lg skeleton-shimmer shrink-0" />
              <div className="flex-1 flex flex-col justify-between py-1">
                <div className="flex flex-col gap-2">
                  <div className="h-4 w-2/3 rounded skeleton-shimmer" />
                  <div className="h-3.5 w-full rounded skeleton-shimmer" />
                  <div className="h-3.5 w-4/5 rounded skeleton-shimmer" />
                </div>
                <div className="flex items-center justify-between pt-2">
                  <div className="h-5 w-16 rounded-full skeleton-shimmer" />
                  <div className="h-9 w-20 rounded-full skeleton-shimmer" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant/50 p-10 text-center flex flex-col items-center gap-2.5 animate-fade-in">
          <div className="w-12 h-12 rounded-full bg-light-surface-container text-light-outline flex items-center justify-center">
            <SlidersHorizontal className="w-5 h-5" aria-hidden="true" />
          </div>
          <h3 className="font-headline text-headline-sm text-light-primary">
            No matching dishes found
          </h3>
          <p className="font-body text-body-sm text-light-on-surface-variant max-w-xs">
            Try searching for another flavor or clearing your active category and dietary filters.
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="mt-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              Reset all filters
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 animate-fade-in">
          {filteredItems.map((item) => (
            <DishCard
              key={item.id}
              item={item}
              inBagQty={cartQuantitiesByItemId[item.id] ?? 0}
              onQuickAdd={onQuickAdd}
              onSelectItem={onSelectItem}
            />
          ))}
        </div>
      )}
    </section>
  );
}

interface DishCardProps {
  item: MenuItem;
  inBagQty: number;
  onQuickAdd: (item: MenuItem) => void;
  onSelectItem: (item: MenuItem) => void;
}

function DishCard({ item, inBagQty, onQuickAdd, onSelectItem }: DishCardProps) {
  return (
    <article className="group rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/50 p-3.5 md:p-4 flex gap-3.5 md:gap-4 shadow-sm hover:-translate-y-0.5 hover:shadow-md hover:border-light-outline-variant transition-all duration-200 h-full">
      <button
        type="button"
        onClick={() => onSelectItem(item)}
        aria-label={`Customize ${item.name}`}
        className="w-24 h-24 sm:w-28 sm:h-28 rounded-lg overflow-hidden shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary bg-light-surface-container"
      >
        <CafeImage
          src={item.image}
          alt={item.name}
          category={item.category}
          className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-300"
        />
      </button>

      <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
        <div>
          <button
            type="button"
            onClick={() => onSelectItem(item)}
            className="w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-light-secondary rounded"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <DietaryMark type={item.dietaryType} size="sm" />
                <h3 className="font-title text-title-md text-light-on-surface group-hover:text-light-primary transition-colors truncate">
                  {item.name}
                </h3>
              </div>
              <span className="font-title text-title-md text-light-primary tabular-nums shrink-0">
                {formatCurrency(item.price)}
              </span>
            </div>

            <p className="font-body text-body-sm text-light-on-surface-variant line-clamp-2 mt-1">
              {item.description}
            </p>
          </button>

          <p className="font-body text-[12px] text-light-secondary mt-1.5 truncate">
            {item.bestseller ? 'Bestseller' : item.seasonal ? 'Seasonal' : item.categoryLabel}
            <span aria-hidden="true"> · </span>
            <span>{item.prepMinutes} min</span>
            {inBagQty > 0 && (
              <>
                <span aria-hidden="true"> · </span>
                <span className="font-bold text-light-tertiary tabular-nums">
                  {inBagQty} in bag
                </span>
              </>
            )}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <button
            type="button"
            onClick={() => onSelectItem(item)}
            className="font-label text-label-md text-light-on-surface-variant hover:text-light-primary underline-offset-4 hover:underline transition-colors cursor-pointer py-1"
          >
            Customize
          </button>

          <button
            type="button"
            onClick={() => onQuickAdd(item)}
            className="inline-flex items-center gap-1 min-h-[38px] px-4 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container active:scale-[0.97] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={2.5} aria-hidden="true" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}
