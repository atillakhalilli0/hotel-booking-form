import React from 'react';
import { motion } from 'framer-motion';
import {
  TbCompass,
  TbArrowRight,
  TbMapPin,
  TbCalendarEvent,
  TbToolsKitchen2,
  TbReceipt,
  TbSparkles,
  TbBuildingSkyscraper,
  TbCheck,
} from 'react-icons/tb';
import { Button } from './ui/Button';
import { SmartImage } from './ui/SmartImage';
import { ThemeToggle } from './ui/ThemeToggle';
import { IMAGES, DESTINATION_IMAGES, HOTEL_IMAGES } from '../lib/images';
import { countries, hotels, boardTypes, meals } from '../data/mockData';
import {
  EASE_OUT,
  staggerContainer,
  staggerItem,
} from '../lib/motion';

interface HomePageProps {
  onStartJourney: () => void;
}

const DESTINATION_META: Record<
  string,
  { subtitle: string; highlight: string }
> = {
  Turkey: {
    subtitle: 'Bosphorus horizons & Mediterranean shores',
    highlight: 'Istanbul · Antalya',
  },
  UAE: {
    subtitle: 'Architectural skylines & private island resorts',
    highlight: 'Dubai Marina · Palm Jumeirah',
  },
  Italy: {
    subtitle: 'Timeless piazzas & artisanal Italian dining',
    highlight: 'Rome Historic Center',
  },
};

const BOARD_DETAILS: Record<
  string,
  { badge: string; description: string; perks: string[] }
> = {
  FB: {
    badge: 'All-Inclusive Dining',
    description: 'Breakfast, curated local lunch, and evening dinner included daily.',
    perks: ['Daily hotel stay', 'Curated lunch selection', 'Evening dinner course'],
  },
  HB: {
    badge: 'Flexible Half-Day',
    description: 'Pair your stay with either a local lunch or dinner each day.',
    perks: ['Daily hotel stay', 'Lunch or dinner choice', 'Swap per day'],
  },
  NB: {
    badge: 'Room Only',
    description: 'Pure accommodation freedom with optional à la carte flexibility.',
    perks: ['Daily hotel stay', 'No meal lock-in', 'Lowest base fare'],
  },
};

const WORKFLOW_STEPS = [
  {
    number: '01',
    icon: TbCalendarEvent,
    title: 'Configure Your Stay',
    description:
      'Choose your citizenship, destination country, travel dates, and preferred board plan in seconds.',
  },
  {
    number: '02',
    icon: TbToolsKitchen2,
    title: 'Curate Each Day',
    description:
      'Select your hotel and local culinary experiences day by day with live per-night pricing.',
  },
  {
    number: '03',
    icon: TbReceipt,
    title: 'Review & Confirm',
    description:
      'Inspect a transparent cost breakdown chart and generate your printable booking ticket.',
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onStartJourney }) => {
  return (
    <div className="min-h-screen flex flex-col bg-bg text-text theme-transition">
      {/* Homepage Header */}
      <header className="sticky top-0 z-30 bg-surface/92 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 rounded-[var(--radius-sm)] pr-1"
          >
            <div className="w-9 h-9 rounded-[var(--radius-sm)] bg-primary text-primary-contrast flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
              <TbCompass className="w-5 h-5" />
            </div>
            <div className="leading-none">
              <span className="font-display text-xl font-semibold tracking-tight text-text block">
                Voyage
              </span>
              <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-text-muted hidden sm:block mt-0.5">
                Hotel &amp; Itinerary
              </span>
            </div>
          </a>

          <nav
            aria-label="Homepage sections"
            className="hidden md:flex items-center gap-6 text-xs font-semibold text-text-muted"
          >
            <a href="#destinations" className="hover:text-text transition-colors">
              Destinations
            </a>
            <a href="#how-it-works" className="hover:text-text transition-colors">
              How It Works
            </a>
            <a href="#board-plans" className="hover:text-text transition-colors">
              Board Plans
            </a>
            <a href="#featured-stays" className="hover:text-text transition-colors">
              Featured Stays
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <Button
              size="sm"
              onClick={onStartJourney}
              rightIcon={<TbArrowRight className="w-4 h-4" />}
            >
              Create Your Journey
            </Button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-border">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
                className="lg:col-span-6 space-y-6"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-2 border border-border text-xs font-mono uppercase tracking-[0.14em] text-primary">
                  <TbSparkles className="w-3.5 h-3.5 text-accent" />
                  <span>Bespoke Multi-Day Travel Planner</span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-tight leading-[1.08] text-text">
                  Tailored stays &amp; daily dining,{' '}
                  <span className="text-primary italic font-normal">
                    crafted your way.
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-text-muted leading-relaxed max-w-xl">
                  Design an editorial hotel and culinary itinerary across Turkey,
                  the UAE, and Italy. Mix properties, customize daily lunch and
                  dinner boards, and see real-time transparent pricing before you
                  book.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Button
                    size="lg"
                    onClick={onStartJourney}
                    rightIcon={<TbArrowRight className="w-4 h-4" />}
                    className="shadow-sm"
                  >
                    Create Your Journey
                  </Button>
                  <a
                    href="#destinations"
                    className="inline-flex items-center justify-center h-11 px-5 rounded-[var(--radius-sm)] border border-border-strong bg-surface hover:bg-surface-2 text-sm font-semibold text-text transition-colors"
                  >
                    Explore Destinations
                  </a>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-5 border-t border-border max-w-md">
                  <div>
                    <div className="font-display text-2xl font-semibold text-text">
                      3
                    </div>
                    <div className="text-xs text-text-muted">Countries</div>
                  </div>
                  <div>
                    <div className="font-display text-2xl font-semibold text-text">
                      5
                    </div>
                    <div className="text-xs text-text-muted">Curated Hotels</div>
                  </div>
                  <div>
                    <div className="font-display text-2xl font-semibold text-text">
                      Live
                    </div>
                    <div className="text-xs text-text-muted">Daily Fare Sync</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.97, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT }}
                className="lg:col-span-6 relative"
              >
                <div className="relative rounded-[var(--radius-lg)] overflow-hidden border border-border shadow-xl bg-surface">
                  <SmartImage
                    asset={IMAGES.heroSuite}
                    priority
                    aspectClassName="aspect-[4/3]"
                  />
                  <div className="absolute bottom-4 left-4 right-4 sm:left-5 sm:right-5 bg-surface/92 backdrop-blur-md border border-border rounded-[var(--radius-md)] p-4 flex items-center justify-between gap-4 shadow-lg">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent block">
                        Ready to Configure
                      </span>
                      <p className="font-display text-base sm:text-lg font-semibold text-text">
                        Day-by-Day Hotel &amp; Meal Builder
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onStartJourney}
                      aria-label="Create your journey"
                      className="w-10 h-10 rounded-full bg-primary text-primary-contrast flex items-center justify-center shrink-0 hover:bg-primary-hover transition-colors cursor-pointer"
                    >
                      <TbArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Destinations Section */}
        <section id="destinations" className="py-14 sm:py-18 border-b border-border bg-surface/40">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-primary block mb-2">
                  Curated Regions
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-text">
                  Three iconic destinations
                </h2>
              </div>
              <p className="text-sm text-text-muted max-w-md">
                Each destination features handpicked hotels and authentic regional
                lunch and dinner menus tailored to your board preference.
              </p>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid md:grid-cols-3 gap-6"
            >
              {countries.map((country) => {
                const countryHotels = hotels[country.name] ?? [];
                const minPrice = Math.min(...countryHotels.map((h) => h.price));
                const meta = DESTINATION_META[country.name];
                const image = DESTINATION_IMAGES[country.name];

                return (
                  <motion.article
                    key={country.id}
                    variants={staggerItem}
                    className="group rounded-[var(--radius-lg)] border border-border bg-surface overflow-hidden flex flex-col hover:border-border-strong transition-colors"
                  >
                    <div className="overflow-hidden">
                      <SmartImage
                        asset={image}
                        aspectClassName="aspect-[16/10]"
                        imgClassName="group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <h3 className="font-display text-2xl font-semibold text-text">
                            {country.name}
                          </h3>
                          <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-surface-2 border border-border text-text-muted">
                            From ${minPrice}/nt
                          </span>
                        </div>
                        <p className="text-sm text-text-muted mb-3">
                          {meta?.subtitle}
                        </p>
                        <div className="inline-flex items-center gap-1.5 text-xs font-medium text-primary">
                          <TbMapPin className="w-3.5 h-3.5" />
                          <span>{meta?.highlight}</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={onStartJourney}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-text hover:text-primary transition-colors cursor-pointer pt-3 border-t border-border"
                      >
                        <span>Start planning in {country.name}</span>
                        <TbArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-14 sm:py-18 border-b border-border">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-10">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent block mb-2">
                Simple 3-Step Flow
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-text">
                From initial dates to confirmed itinerary
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {WORKFLOW_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.number}
                    className="rounded-[var(--radius-lg)] border border-border bg-surface p-6 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-[var(--radius-sm)] bg-surface-2 border border-border flex items-center justify-center text-primary">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-sm font-semibold text-text-muted">
                        {item.number}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-text">
                      {item.title}
                    </h3>
                    <p className="text-sm text-text-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Board Plans & Culinary Section */}
        <section id="board-plans" className="py-14 sm:py-18 border-b border-border bg-surface/40">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-primary block">
                  Flexible Dining Boards
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-text">
                  Dine on your own schedule
                </h2>
                <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                  Choose Full Board, Half Board, or No Board up front, then pick
                  regional favorites like{' '}
                  <span className="text-text font-medium">
                    {meals.Turkey.dinner[0].name}
                  </span>
                  ,{' '}
                  <span className="text-text font-medium">
                    {meals.UAE.dinner[0].name}
                  </span>
                  , or{' '}
                  <span className="text-text font-medium">
                    {meals.Italy.dinner[0].name}
                  </span>{' '}
                  for each day of your stay.
                </p>

                <div className="rounded-[var(--radius-lg)] overflow-hidden border border-border">
                  <SmartImage
                    asset={IMAGES.resortDeck}
                    aspectClassName="aspect-[16/10]"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 grid sm:grid-cols-3 lg:grid-cols-1 gap-4">
                {boardTypes.map((board) => {
                  const detail = BOARD_DETAILS[board.code];
                  return (
                    <div
                      key={board.code}
                      className="rounded-[var(--radius-lg)] border border-border bg-surface p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-primary/10 text-primary">
                            {board.code}
                          </span>
                          <h3 className="font-display text-lg font-semibold text-text">
                            {board.name}
                          </h3>
                          <span className="text-xs text-text-muted hidden sm:inline">
                            · {detail?.badge}
                          </span>
                        </div>
                        <p className="text-sm text-text-muted">
                          {detail?.description}
                        </p>
                      </div>

                      <ul className="space-y-1 shrink-0 text-xs text-text-muted">
                        {detail?.perks.map((perk) => (
                          <li key={perk} className="flex items-center gap-1.5">
                            <TbCheck className="w-3.5 h-3.5 text-success shrink-0" />
                            <span>{perk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Featured Stays Section */}
        <section id="featured-stays" className="py-14 sm:py-18 border-b border-border">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-primary block mb-2">
                  Signature Properties
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-text">
                  Handpicked hotels across every route
                </h2>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={onStartJourney}
                rightIcon={<TbArrowRight className="w-4 h-4" />}
              >
                Create Your Journey
              </Button>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {Object.entries(hotels).flatMap(([countryName, list]) =>
                list.map((hotel) => (
                  <div
                    key={hotel.id}
                    className="rounded-[var(--radius-lg)] border border-border bg-surface overflow-hidden flex flex-col"
                  >
                    <SmartImage
                      asset={HOTEL_IMAGES[hotel.id]}
                      aspectClassName="aspect-[16/10]"
                    />
                    <div className="p-4 flex items-center justify-between gap-3">
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-text-muted flex items-center gap-1">
                          <TbBuildingSkyscraper className="w-3.5 h-3.5 text-primary" />
                          {countryName}
                        </span>
                        <h3 className="font-display text-lg font-semibold text-text mt-0.5">
                          {hotel.name}
                        </h3>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-mono text-base font-semibold text-primary tabular-nums">
                          ${hotel.price}
                        </span>
                        <span className="block text-[11px] text-text-muted">
                          per night
                        </span>
                      </div>
                    </div>
                  </div>
                )),
              )}
            </div>
          </div>
        </section>

        {/* Bottom CTA Section */}
        <section className="py-14 sm:py-18">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent block">
              Start Planning Now
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-text">
              Ready to build your custom itinerary?
            </h2>
            <p className="text-sm sm:text-base text-text-muted max-w-xl mx-auto">
              Launch the interactive Voyage planner to configure your dates,
              compare daily hotel rates, and generate your booking summary.
            </p>
            <div className="pt-2">
              <Button
                size="lg"
                onClick={onStartJourney}
                rightIcon={<TbArrowRight className="w-4 h-4" />}
              >
                Create Your Journey
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-surface/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-text-muted">
          <span className="font-mono tracking-wider uppercase text-[11px]">
            Voyage Hotel &amp; Itinerary Planner
          </span>
          <span>Turkey · UAE · Italy — Real-time daily fare calculation</span>
        </div>
      </footer>
    </div>
  );
};
