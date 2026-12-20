import { INTERIOR_IMAGE } from '../data/menu';
import { CafeImage } from './CafeImage';

export function StorySection() {
  return (
    <section
      id="story-mobile"
      className="w-full bg-light-surface-container-low py-6 md:py-14"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 flex flex-col md:grid md:grid-cols-2 md:items-center gap-4 md:gap-10 lg:gap-14">
        <div className="w-full aspect-[4/3] rounded-lg md:rounded-xl overflow-hidden shadow-sm">
          <CafeImage
            src={INTERIOR_IMAGE}
            alt="Brew & Bloom café interior"
            category="espresso"
            className="w-full h-full object-cover object-bottom"
          />
        </div>

        <div className="flex flex-col items-start gap-3 md:gap-4">
          <span className="font-label text-label-md text-light-secondary uppercase tracking-wider">
            Our Café
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary text-balance">
            Crafted Slow, Served Warm
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-lg">
            Direct-trade Chikmagalur and Coorg micro-lots roasted in-house and paired with stone-milled, 72-hour fermented morning pastries.
          </p>

          <dl className="hidden md:grid grid-cols-3 gap-6 pt-4 mt-2 border-t border-light-outline-variant/60 w-full max-w-lg">
            <div>
              <dt className="font-headline text-headline-sm text-light-primary tabular-nums">72 hr</dt>
              <dd className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                Pastry fermentation
              </dd>
            </div>
            <div>
              <dt className="font-headline text-headline-sm text-light-primary tabular-nums">Weekly</dt>
              <dd className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                Small-batch roasting
              </dd>
            </div>
            <div>
              <dt className="font-headline text-headline-sm text-light-primary tabular-nums">100%</dt>
              <dd className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                Direct-trade farms
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
