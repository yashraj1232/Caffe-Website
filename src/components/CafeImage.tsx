import { useState } from 'react';
import { Coffee, Croissant, Leaf, Utensils } from 'lucide-react';
import { MenuCategory } from '../types/cafe';

interface CafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  category?: Exclude<MenuCategory, 'all'>;
}

export function CafeImage({ src, alt, className = '', category = 'espresso' }: CafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    const Icon =
      category === 'bakery'
        ? Croissant
        : category === 'botanicals'
          ? Leaf
          : category === 'plates'
            ? Utensils
            : Coffee;

    const palette =
      category === 'botanicals'
        ? 'from-light-tertiary-container via-[#EAF4EE] to-light-surface-container text-light-tertiary'
        : category === 'bakery'
          ? 'from-light-secondary-container via-[#FAF0E6] to-light-surface-container text-light-secondary'
          : 'from-[#EFE6DE] via-light-surface-container-low to-light-surface-container text-light-primary';

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br ${palette} select-none ${className}`}
      >
        <Icon className="w-7 h-7 opacity-75" strokeWidth={1.6} aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
