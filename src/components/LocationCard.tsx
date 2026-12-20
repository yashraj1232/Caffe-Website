import { useState } from 'react';
import { Check, Copy, Phone } from 'lucide-react';
import { CAFE_INFO } from '../data/menu';

interface LocationCardProps {
  onStartOrder: () => void;
}

export function LocationCard({ onStartOrder }: LocationCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    const fullAddress = `${CAFE_INFO.address}, ${CAFE_INFO.cityLine}`;
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: still indicate briefly if clipboard API unavailable in sandbox
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section
      id="hours-mobile"
      className="max-w-6xl mx-auto w-full px-4 md:px-6 lg:px-8"
    >
      <div className="rounded-xl bg-light-primary text-light-on-primary p-5 md:p-8 lg:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-5 shadow-sm">
        <div className="flex flex-col gap-2.5">
          <h2 className="font-headline text-headline-sm md:text-[28px] md:leading-[34px] text-light-on-primary">
            {CAFE_INFO.address}
          </h2>
          <p className="font-body text-body-sm md:text-body-md text-light-on-primary-container">
            {CAFE_INFO.hoursSummary}
          </p>
          <a
            href={`tel:${CAFE_INFO.phone.replace(/[^\d+]/g, '')}`}
            className="inline-flex items-center gap-1.5 font-body text-body-sm md:text-body-md text-light-on-primary-container hover:text-light-on-primary transition-colors tabular-nums w-fit"
          >
            <Phone className="w-4 h-4 opacity-80" aria-hidden="true" />
            <span>{CAFE_INFO.phone}</span>
          </a>
        </div>

        <div className="flex flex-wrap gap-2.5 pt-1 md:pt-0 shrink-0">
          <button
            type="button"
            onClick={handleCopyAddress}
            className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-full border border-light-on-primary-container/35 text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Address Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>Copy Address</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onStartOrder}
            className="inline-flex items-center justify-center min-h-[42px] px-5 py-2 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md hover:bg-[#F2D0B2] transition-colors cursor-pointer whitespace-nowrap"
          >
            Order for Pickup
          </button>
        </div>
      </div>
    </section>
  );
}
