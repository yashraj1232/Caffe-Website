import { useEffect, useState } from 'react';
import { Clock, Flame, Minus, Plus, X } from 'lucide-react';
import { formatCurrency } from '../data/menu';
import { CartItem, MenuItem } from '../types/cafe';
import { CafeImage } from './CafeImage';
import { DietaryMark } from './DietaryMark';

interface ItemDetailModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddCustomized: (cartItem: CartItem) => void;
}

export function ItemDetailModal({ item, onClose, onAddCustomized }: ItemDetailModalProps) {
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!item) return;
    const defaults: Record<string, string> = {};
    for (const group of item.customizationGroups) {
      defaults[group.id] = group.defaultChoiceId;
    }
    setSelectedOptions(defaults);
    setQuantity(1);
    setNote('');
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  let extraPrice = 0;
  const optionLabels: string[] = [];
  for (const group of item.customizationGroups) {
    const choiceId = selectedOptions[group.id] ?? group.defaultChoiceId;
    const choice = group.choices.find((c) => c.id === choiceId) ?? group.choices[0];
    if (choice) {
      extraPrice += choice.priceDelta;
      optionLabels.push(choice.label);
    }
  }

  const unitPrice = item.price + extraPrice;
  const lineTotal = unitPrice * quantity;

  const handleSubmit = () => {
    const cleanNote = note.trim();
    const optionKey = item.customizationGroups
      .map((g) => `${g.id}=${selectedOptions[g.id] ?? g.defaultChoiceId}`)
      .join('|');
    const cartKey = `${item.id}::${optionKey}::${cleanNote.toLowerCase()}`;

    onAddCustomized({
      cartKey,
      itemId: item.id,
      name: item.name,
      basePrice: item.price,
      unitPrice,
      quantity,
      image: item.image,
      dietaryType: item.dietaryType,
      selectedOptions: { ...selectedOptions },
      optionLabels,
      note: cleanNote,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="item-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1C1C19]/50 backdrop-blur-[2px] animate-fade-in p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg max-h-[90vh] bg-light-surface rounded-t-3xl sm:rounded-2xl shadow-xl flex flex-col overflow-hidden animate-sheet-up border border-light-outline-variant/40"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="overflow-y-auto flex-1">
          <div className="relative aspect-[16/10] bg-light-surface-container">
            <CafeImage
              src={item.image}
              alt={item.name}
              category={item.category}
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close item details"
              className="absolute top-3 right-3 w-11 h-11 rounded-full bg-light-surface/90 backdrop-blur-md text-light-primary flex items-center justify-center shadow-sm hover:bg-light-surface cursor-pointer focus-visible:outline-2 focus-visible:outline-light-secondary"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="p-5 flex flex-col gap-5">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <DietaryMark type={item.dietaryType} showLabel size="md" />
                <span className="text-light-outline" aria-hidden="true">·</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {item.categoryLabel}
                </span>
              </div>

              <div className="flex items-start justify-between gap-3">
                <h2
                  id="item-modal-title"
                  className="font-headline text-headline-lg-mobile text-light-primary"
                >
                  {item.name}
                </h2>
                <span className="font-title text-title-lg text-light-primary tabular-nums shrink-0">
                  {formatCurrency(item.price)}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-1.5 font-body text-body-sm text-light-on-surface-variant">
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  {item.prepMinutes} min
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Flame className="w-3.5 h-3.5" aria-hidden="true" />
                  {item.calories} kcal
                </span>
                {item.dietary.length > 1 && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{item.dietary.slice(1).join(' / ')}</span>
                  </>
                )}
              </div>

              <p className="font-body text-body-md text-light-on-surface-variant mt-3 text-pretty">
                {item.longDescription}
              </p>

              <p className="font-body text-body-sm text-light-secondary mt-2">
                Tasting notes: {item.tastingNotes.join(' · ')}
              </p>
            </div>

            {/* Customization groups */}
            {item.customizationGroups.map((group) => {
              const currentId = selectedOptions[group.id] ?? group.defaultChoiceId;
              return (
                <fieldset key={group.id} className="flex flex-col gap-2">
                  <legend className="font-title text-title-md text-light-primary mb-1">
                    {group.title}
                  </legend>
                  <div className="grid grid-cols-1 gap-2">
                    {group.choices.map((choice) => {
                      const active = currentId === choice.id;
                      return (
                        <label
                          key={choice.id}
                          className={`flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl border transition-colors cursor-pointer ${
                            active
                              ? 'border-light-primary bg-light-surface-container-low'
                              : 'border-light-outline-variant/60 bg-light-surface-container-lowest hover:bg-light-surface-container-low/60'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <input
                              type="radio"
                              name={group.id}
                              checked={active}
                              onChange={() =>
                                setSelectedOptions((prev) => ({
                                  ...prev,
                                  [group.id]: choice.id,
                                }))
                              }
                              className="w-4 h-4 accent-[#321716]"
                            />
                            <span className="font-body text-body-sm text-light-on-surface">
                              {choice.label}
                            </span>
                          </div>
                          <span className="font-mono text-body-sm text-light-on-surface-variant tabular-nums">
                            {choice.priceDelta > 0
                              ? `+${formatCurrency(choice.priceDelta)}`
                              : 'Incl.'}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              );
            })}

            {/* Optional Note */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="barista-note"
                className="font-title text-title-md text-light-primary"
              >
                Special Request
              </label>
              <textarea
                id="barista-note"
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Less sweet, extra hot, no ice, allergy note…"
                maxLength={140}
                className="w-full px-3.5 py-2.5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/70 font-body text-body-sm text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 resize-none"
              />
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-light-outline-variant/50 bg-light-surface flex items-center gap-3">
          <div className="inline-flex items-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest h-12 px-1 shrink-0">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="w-10 h-10 rounded-full flex items-center justify-center text-light-primary hover:bg-light-surface-container-low cursor-pointer"
            >
              <Minus className="w-4 h-4" aria-hidden="true" />
            </button>
            <span className="w-7 text-center font-title text-title-md tabular-nums text-light-primary">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(20, q + 1))}
              aria-label="Increase quantity"
              className="w-10 h-10 rounded-full flex items-center justify-center text-light-primary hover:bg-light-surface-container-low cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            className="flex-1 h-12 px-5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Add to Bag</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{formatCurrency(lineTotal)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
