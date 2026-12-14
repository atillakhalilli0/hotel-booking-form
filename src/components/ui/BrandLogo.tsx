import React from 'react';
import voyageLogo from '../../assets/voyage.svg';

/** Brand emblem and wordmark rendered in the top navigation bars. */
export const BrandLogo: React.FC = () => (
  <>
    <img
      src={voyageLogo}
      alt="Voyage logo"
      className="h-8 w-auto rounded-full shrink-0 transition-transform duration-200 group-hover:scale-105 dark:ring-1 dark:ring-white/15"
    />
    <div className="leading-none">
      <span className="font-display text-xl font-semibold tracking-tight text-text block">
        Voyage
      </span>
      <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-text-muted hidden sm:block mt-0.5">
        Hotel &amp; Itinerary
      </span>
    </div>
  </>
);
