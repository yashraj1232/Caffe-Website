import { ArrowRight, ShoppingBag } from 'lucide-react';
import { formatCurrency } from '../data/menu';

interface StickyCartBarProps {
  itemCount: number;
  subtotal: number;
  visible: boolean;
  onOpenCart: () => void;
}

export function StickyCartBar({
  itemCount,
  subtotal,
  visible,
  onOpenCart,
}: StickyCartBarProps) {
  if (!visible || itemCount === 0) return null;

  return (
    <div
      className="fixed bottom-3 left-3 right-3 sm:left-auto sm:right-6 sm:bottom-6 z-30 flex justify-center sm:justify-end pointer-events-none animate-sheet-up"
      aria-live="polite"
    >
      <button
        type="button"
        onClick={onOpenCart}
        aria-label={`View bag with ${itemCount} ${itemCount === 1 ? 'item' : 'items'}, subtotal ${formatCurrency(subtotal)}`}
        className="pointer-events-auto w-full max-w-md sm:w-auto sm:min-w-[300px] h-13 px-4 rounded-full bg-light-primary text-light-on-primary shadow-xl border border-light-on-primary-container/15 flex items-center justify-between gap-4 hover:bg-light-primary-container active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-8 h-8 rounded-full bg-light-primary-container text-light-secondary-container flex items-center justify-center shrink-0">
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
          </span>
          <div className="flex items-center gap-2 truncate">
            <span className="font-label text-label-md tabular-nums whitespace-nowrap">
              {itemCount} {itemCount === 1 ? 'item' : 'items'}
            </span>
            <span className="text-light-on-primary-container/70" aria-hidden="true">
              ·
            </span>
            <span className="font-title text-title-md tabular-nums whitespace-nowrap">
              {formatCurrency(subtotal)}
            </span>
          </div>
        </div>

        <span className="inline-flex items-center gap-1 font-label text-label-md text-light-secondary-container whitespace-nowrap shrink-0">
          <span>View Bag</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </span>
      </button>
    </div>
  );
}
