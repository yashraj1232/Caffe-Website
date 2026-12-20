import { DietaryType } from '../types/cafe';

interface DietaryMarkProps {
  type: DietaryType;
  showLabel?: boolean;
  size?: 'sm' | 'md';
}

/**
 * Authentic Indian FSSAI-style Vegetarian / Non-Vegetarian mark.
 * Always pairs color with distinct inner shape (circle vs triangle) and accessible label.
 */
export function DietaryMark({ type, showLabel = false, size = 'sm' }: DietaryMarkProps) {
  const isVeg = type === 'veg';
  const boxClass = size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5';

  return (
    <span
      className="inline-flex items-center gap-1.5 shrink-0"
      aria-label={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
    >
      <span
        aria-hidden="true"
        className={`${boxClass} rounded-[3px] border-[1.5px] flex items-center justify-center shrink-0 ${
          isVeg ? 'border-veg bg-light-surface-container-lowest' : 'border-non-veg bg-light-surface-container-lowest'
        }`}
      >
        {isVeg ? (
          <span className="w-1.5 h-1.5 rounded-full bg-veg" />
        ) : (
          <svg viewBox="0 0 10 10" className="w-2 h-2 fill-non-veg">
            <polygon points="5,1.5 8.8,8.5 1.2,8.5" />
          </svg>
        )}
      </span>
      {showLabel && (
        <span
          className={`font-label text-[11px] leading-none ${
            isVeg ? 'text-veg' : 'text-non-veg'
          }`}
        >
          {isVeg ? 'Veg' : 'Non-Veg'}
        </span>
      )}
    </span>
  );
}
