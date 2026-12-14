import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BENTO_MUNCHIES_IMG,
  BENTO_PRODUCE_IMG,
  CATEGORIES,
  CURATED_MOMENTS,
  HERO_SHOWCASE_IMG,
  PRODUCTS,
  PROFILE_AVATAR,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ProductCard, QtyStepper } from './ProductCard';

export const Storefront: React.FC = () => {
  const {
    selectedLocation,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    cart,
    addToCart,
    decrementFromCart,
    applyCoupon,
    setTrackingOpen,
    activateFlashPlus,
    hasFlashPlus,
    activeOrder,
    setActiveView,
    setQuickViewProduct,
    showToast,
  } = useStore();

  const categoryTrackRef = useRef<HTMLDivElement>(null);

  // Live Flash Drop countdown timer (04 : 18 : 32)
  const [secondsLeft, setSecondsLeft] = useState(4 * 3600 + 18 * 60 + 32);
  useEffect(() => {
    const id = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 4 * 3600));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const formattedCountdown = useMemo(() => {
    const h = Math.floor(secondsLeft / 3600);
    const m = Math.floor((secondsLeft % 3600) / 60);
    const s = secondsLeft % 60;
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${pad(h)} : ${pad(m)} : ${pad(s)}`;
  }, [secondsLeft]);

  const scrollCategories = (distance: number) => {
    categoryTrackRef.current?.scrollBy({ left: distance, behavior: 'smooth' });
  };

  const openCategoryAisle = (categoryId: string) => {
    setSearchQuery('');
    setSelectedCategory(categoryId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const popularProducts = useMemo(() => PRODUCTS.filter((p) => p.section === 'popular'), []);
  const harvestProducts = useMemo(() => PRODUCTS.filter((p) => p.section === 'harvest'), []);
  const flashDeals = useMemo(() => PRODUCTS.filter((p) => p.section === 'flash'), []);
  const valueProducts = useMemo(() => PRODUCTS.filter((p) => p.section === 'value'), []);

  const isFiltering = Boolean(searchQuery.trim() || selectedCategory);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchCat = !selectedCategory || p.category === selectedCategory;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.weight.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [searchQuery, selectedCategory]);

  const activeCategoryObj = useMemo(
    () => CATEGORIES.find((c) => c.id === selectedCategory) || null,
    [selectedCategory]
  );

  return (
    <div className="flex flex-col w-full">
      {/* Top Notification Bar: Delivery Speed & Active Zone */}
      <div className="w-full bg-surface-container-low py-space-xs px-3 sm:px-margin rounded-xl mb-space-md flex flex-wrap items-center justify-between gap-space-xs sm:gap-space-sm">
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-space-xs sm:gap-space-sm min-w-0">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary text-on-secondary font-label-sm text-label-sm whitespace-nowrap flex-shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed animate-ping" />
            LIVE DISPATCH ACTIVE
          </span>
          <span className="font-body-sm text-body-sm text-on-surface">
            ⚡ {selectedLocation.darkstoreName}:{' '}
            <strong className="tnum">Average speed {selectedLocation.avgSpeedMins} mins</strong>{' '}
            across {selectedLocation.ordersToday.toLocaleString()} orders today
          </span>
        </div>
        <div className="flex items-center gap-space-md">
          <span className="font-label-sm text-label-sm text-on-surface-variant hidden md:inline tnum">
            Current Fleet: {selectedLocation.evRiders} EV Riders in 1.8km radius
          </span>
          <button
            type="button"
            onClick={() => setTrackingOpen(true)}
            className="text-primary hover:text-primary-container font-label-sm text-label-sm flex items-center gap-1 transition-colors whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[16px]">moped</span>
            Live Fleet Telemetry
          </button>
        </div>
      </div>

      {/* FILTERED RESULTS VIEW (when searching or category aisle selected) */}
      {isFiltering && (
        <section className="w-full mb-space-xl p-space-lg rounded-2xl bg-surface-container-lowest shadow-sm border border-[#EBECEF] flex flex-col gap-space-md">
          <div className="flex flex-wrap items-center justify-between gap-space-sm">
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm text-primary font-bold uppercase tracking-wider">
                {activeCategoryObj ? 'Darkstore Aisle' : 'Live Search Results'}
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
                {activeCategoryObj
                  ? `${activeCategoryObj.name}`
                  : `Results for "${searchQuery.trim()}"`}
              </h2>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'} in
                stock at {selectedLocation.darkstoreName} • {selectedLocation.etaMins} min delivery
              </span>
            </div>

            <div className="flex items-center gap-space-sm">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory(null);
                  setSearchQuery('');
                }}
                className="flex items-center gap-1 px-space-md py-space-xs rounded-xl bg-surface-container hover:bg-surface-container-highest text-on-surface font-label-md text-label-md transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]">close</span>
                Clear Filter
              </button>
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-space-sm md:gap-space-md">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="py-10 text-center flex flex-col items-center gap-space-sm">
              <span className="material-symbols-outlined text-4xl text-on-surface-variant">
                search_off
              </span>
              <p className="font-headline-sm text-headline-sm text-on-surface">
                No instant matches for "{searchQuery}"
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Try searching for Milk, Mangoes, Paneer, Cold Brew, Maggi, or Gelato.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory(null);
                  setSearchQuery('');
                }}
                className="mt-2 px-space-lg py-space-xs bg-primary-container text-on-primary rounded-xl font-label-md text-label-md"
              >
                Browse All Aisles
              </button>
            </div>
          )}
        </section>
      )}

      {/* 1. HERO SECTION */}
      {!isFiltering && (
        <section className="relative w-full rounded-2xl bg-gradient-to-br from-surface-container-lowest via-surface-container-low to-surface-container-high p-space-md md:p-space-xl shadow-sm mb-space-xl overflow-hidden border border-[#EBECEF]">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-fixed/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-secondary-fixed-dim/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
            {/* Left Column: Editorial Value Prop */}
            <div className="lg:col-span-7 flex flex-col gap-space-sm sm:gap-space-md min-w-0">
              <div className="inline-flex items-center gap-1.5 self-start max-w-full px-3 py-1.5 rounded-full bg-surface-container-lowest text-on-surface shadow-sm">
                <span className="material-symbols-outlined text-primary text-[16px] sm:text-[18px] flex-shrink-0">
                  bolt
                </span>
                <span className="font-label-sm sm:font-label-md text-label-sm sm:text-label-md truncate">
                  Delivering to {selectedLocation.fullAddress}
                </span>
                <span className="w-1 h-1 rounded-full bg-outline flex-shrink-0" />
                <span className="font-label-sm sm:font-label-md text-label-sm sm:text-label-md text-secondary font-bold tnum whitespace-nowrap flex-shrink-0">
                  {selectedLocation.etaMins} Mins
                </span>
              </div>

              <h1 className="text-[28px] leading-[34px] sm:text-headline-xl font-extrabold text-on-surface tracking-tight max-w-xl">
                Everything you need.
                <br />
                <span className="text-primary-container">Delivered before you blink.</span>
              </h1>

              <p className="font-body-md sm:font-body-lg text-body-md sm:text-body-lg text-on-surface-variant max-w-lg">
                Fresh farm-harvested produce, cold dairy, pantry staples, and late-night cravings at
                your door in 10–12 minutes flat. Powered by hyperlocal dark stores.
              </p>

              {/* CTA Cluster */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-space-sm sm:gap-space-md pt-space-xs">
                <a
                  href="#popular-section"
                  className="flex items-center justify-center gap-space-xs px-space-xl py-space-sm bg-primary-container text-on-primary-container hover:bg-primary font-label-lg text-label-lg rounded-xl shadow-sm hover:shadow transition-all group"
                >
                  <span>Start Shopping Now</span>
                  <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </a>
                <a
                  href="#categories-slider"
                  className="flex items-center justify-center gap-space-xs px-space-lg py-space-sm bg-surface-container hover:bg-surface-container-highest text-on-surface font-label-lg text-label-lg rounded-xl transition-colors"
                >
                  <span>Explore 12 Categories</span>
                  <span className="material-symbols-outlined text-[18px]">grid_view</span>
                </a>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-sm pt-space-md">
                <div className="flex items-center gap-space-xs bg-surface-container-lowest/80 backdrop-blur-sm p-space-xs rounded-xl shadow-sm">
                  <span className="material-symbols-outlined text-secondary text-[22px]">eco</span>
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md text-on-surface">
                      100% Farm Fresh
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      Harvested &lt; 18 hrs
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-space-xs bg-surface-container-lowest/80 backdrop-blur-sm p-space-xs rounded-xl shadow-sm">
                  <span className="material-symbols-outlined text-tertiary text-[22px]">
                    ac_unit
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md text-on-surface">
                      Thermal Transit
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      Live cold-chain bags
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-space-xs bg-surface-container-lowest/80 backdrop-blur-sm p-space-xs rounded-xl shadow-sm">
                  <span className="material-symbols-outlined text-primary text-[22px]">
                    verified
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md text-on-surface">
                      Instant 60s Refund
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      UPI auto credit
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Visual Grocery Showcase */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-md bg-surface-container-high">
                <img
                  src={HERO_SHOWCASE_IMG}
                  alt="Indian grocery essentials: Alphonso mangoes, pure cow curd, sourdough loaf, cold pressed juice, iced cold brew"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-inverse-surface/90 backdrop-blur-md text-inverse-on-surface px-space-md py-space-xs rounded-full flex items-center gap-1 shadow-md">
                  <span className="material-symbols-outlined text-secondary-fixed text-[18px]">
                    bolt
                  </span>
                  <span className="font-label-sm text-label-sm tracking-wide tnum">
                    {selectedLocation.etaMins} MINS LIGHTNING DELIVERY
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setTrackingOpen(true)}
                  className="absolute bottom-4 left-4 right-4 bg-surface-container-lowest/95 backdrop-blur-md p-space-sm rounded-xl shadow-md flex items-center justify-between hover:bg-surface-container-lowest transition-colors text-left"
                >
                  <div className="flex items-center gap-space-sm">
                    <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-primary font-bold">
                      <span className="material-symbols-outlined text-[20px]">two_wheeler</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-label-md text-label-md text-on-surface">
                        {activeOrder
                          ? `Order #${activeOrder.id} • On Way`
                          : `${selectedLocation.darkstoreName} • Ready`}
                      </span>
                      <span className="font-body-sm text-body-sm text-secondary flex items-center gap-1 font-semibold">
                        <span className="w-2 h-2 rounded-full bg-secondary" />
                        {activeOrder
                          ? `Rider on bike: ${activeOrder.riderName}`
                          : `${selectedLocation.evRiders} EV riders nearby`}
                      </span>
                    </div>
                  </div>
                  <span className="font-headline-sm text-headline-sm text-primary tnum">
                    {activeOrder ? activeOrder.etaText : `${selectedLocation.etaMins}m ETA`}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 2. QUICK ACCESS CATEGORIES (12 Distinct Categories) */}
      <section className="w-full mb-space-xl flex flex-col gap-space-md" id="categories-slider">
        <div className="flex items-end justify-between">
          <div className="flex flex-col">
            <span className="font-label-sm text-label-sm text-primary uppercase font-bold tracking-wider">
              Explore Darkstore Aisles
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
              Shop by Category
            </h2>
          </div>
          <div className="flex items-center gap-space-xs">
            <button
              type="button"
              onClick={() => scrollCategories(-320)}
              aria-label="Scroll categories left"
              className="w-9 h-9 rounded-full bg-surface-container hover:bg-surface-container-highest text-on-surface flex items-center justify-center transition-colors shadow-sm"
            >
              <span className="material-symbols-outlined text-[20px]">chevron_left</span>
            </button>
            <button
              type="button"
              onClick={() => scrollCategories(320)}
              aria-label="Scroll categories right"
              className="w-9 h-9 rounded-full bg-surface-container hover:bg-surface-container-highest text-on-surface flex items-center justify-center transition-colors shadow-sm"
            >
              <span className="material-symbols-outlined text-[20px]">chevron_right</span>
            </button>
          </div>
        </div>

        <div
          ref={categoryTrackRef}
          className="flex gap-space-md overflow-x-auto pb-space-sm scroll-smooth no-scrollbar"
        >
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory(isSelected ? null : cat.id);
                }}
                className={`flex-shrink-0 w-36 sm:w-40 p-space-sm rounded-2xl transition-all flex flex-col items-center text-center shadow-sm group border ${
                  isSelected
                    ? 'bg-primary-fixed/30 border-primary'
                    : 'bg-surface-container-lowest hover:bg-surface-container border-[#EBECEF]'
                }`}
              >
                <div
                  className={`w-20 h-20 rounded-2xl ${cat.bgTint} flex items-center justify-center mb-space-xs group-hover:scale-105 transition-transform overflow-hidden`}
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="w-16 h-16 object-contain"
                  />
                </div>
                <span className="font-label-md text-label-md text-on-surface group-hover:text-primary transition-colors">
                  {cat.name}
                </span>
                <span
                  className={`font-label-sm text-label-sm font-medium ${
                    cat.id === 'fruits-veggies'
                      ? 'text-secondary'
                      : cat.id === 'late-night'
                      ? 'text-primary font-bold'
                      : 'text-on-surface-variant'
                  }`}
                >
                  {cat.subtitle}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. POPULAR NEAR YOU */}
      <section className="w-full mb-space-xl flex flex-col gap-space-md" id="popular-section">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-space-xs">
          <div>
            <div className="flex items-center gap-space-xs mb-1">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              <span className="font-label-sm text-label-sm text-secondary font-bold uppercase">
                Trending Right Now
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                • Ordered 840+ times in past hour
              </span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
              Popular in {selectedLocation.area.split(',')[0]}
            </h2>
          </div>
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            Live stock synced with {selectedLocation.darkstoreName}
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-space-sm md:gap-space-md">
          {popularProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. SMART OFFERS & PROMOS BENTO GRID */}
      <section className="w-full mb-space-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-space-md">
          {/* Bento 1 */}
          <div className="md:col-span-6 rounded-2xl bg-gradient-to-r from-[#ac2d00] via-[#c93700] to-[#d73b00] text-on-primary shadow-sm relative overflow-hidden flex flex-col sm:flex-row items-stretch min-h-[248px] group">
            <div className="relative z-20 p-space-lg sm:max-w-[60%] flex flex-col justify-between gap-space-xs">
              <div className="flex flex-col gap-space-xs">
                <span className="px-2.5 py-0.5 rounded-full bg-on-primary text-primary font-label-sm text-label-sm self-start font-bold">
                  LIMITED TIME
                </span>
                <h3 className="font-headline-lg text-headline-lg leading-tight text-on-primary">
                  Up to 40% Off Munchies &amp; Snack Fest
                </h3>
                <p className="font-body-md text-body-md text-on-primary/90">
                  Gourmet roasted chips, seasoned makhana, dips &amp; spicy crunchies.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openCategoryAisle('munchies')}
                className="mt-space-sm inline-flex items-center gap-1 font-label-md text-label-md bg-surface-container-lowest text-primary px-space-md py-space-xs rounded-xl shadow-sm self-start hover:bg-surface-container transition-colors"
              >
                Shop Snacks{' '}
                <span className="material-symbols-outlined text-[16px]">chevron_right</span>
              </button>
            </div>
            <div className="relative sm:absolute sm:inset-y-0 sm:right-0 w-full sm:w-[48%] h-44 sm:h-full overflow-hidden pointer-events-none">
              <img
                src={BENTO_MUNCHIES_IMG}
                alt="Crunchy golden kettle chips and spicy salsa dips"
                loading="lazy"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <div className="hidden sm:block absolute inset-0 bg-gradient-to-r from-[#c93700] via-[#c93700]/45 to-transparent" />
              <div className="sm:hidden absolute inset-0 bg-gradient-to-b from-[#c93700] via-transparent to-transparent" />
            </div>
          </div>

          {/* Bento 2 */}
          <div className="md:col-span-6 rounded-2xl bg-gradient-to-r from-[#006e2b] via-[#007c31] to-[#008a39] text-on-secondary shadow-sm relative overflow-hidden flex flex-col sm:flex-row items-stretch min-h-[248px] group">
            <div className="relative z-20 p-space-lg sm:max-w-[60%] flex flex-col justify-between gap-space-xs">
              <div className="flex flex-col gap-space-xs">
                <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm self-start font-bold">
                  MORNING HARVEST
                </span>
                <h3 className="font-headline-lg text-headline-lg leading-tight text-on-secondary">
                  Farm-Fresh Produce Under ₹99
                </h3>
                <p className="font-body-md text-body-md text-on-secondary/90">
                  Hydroponic spinach, crisp bell peppers, vine tomatoes picked before sunrise.
                </p>
              </div>
              <a
                href="#fresh-section"
                className="mt-space-sm inline-flex items-center gap-1 font-label-md text-label-md bg-surface-container-lowest text-secondary px-space-md py-space-xs rounded-xl shadow-sm self-start hover:bg-surface-container transition-colors"
              >
                View Veggies{' '}
                <span className="material-symbols-outlined text-[16px]">chevron_right</span>
              </a>
            </div>
            <div className="relative sm:absolute sm:inset-y-0 sm:right-0 w-full sm:w-[48%] h-44 sm:h-full overflow-hidden pointer-events-none">
              <img
                src={BENTO_PRODUCE_IMG}
                alt="Fresh crisp organic bell peppers and vibrant greens"
                loading="lazy"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <div className="hidden sm:block absolute inset-0 bg-gradient-to-r from-[#007c31] via-[#007c31]/45 to-transparent" />
              <div className="sm:hidden absolute inset-0 bg-gradient-to-b from-[#007c31] via-transparent to-transparent" />
            </div>
          </div>

          {/* Bento 3 */}
          <div className="md:col-span-5 rounded-2xl bg-surface-container-high p-space-lg flex flex-col justify-between shadow-sm">
            <div className="flex flex-col gap-space-xs">
              <span className="px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm self-start font-bold">
                SWEET TOOTH
              </span>
              <h4 className="font-headline-md text-headline-md text-on-surface">
                Buy 2 Get 1 Free on Artisanal Gelatos
              </h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Belgian chocolate, salted caramel &amp; Alfonso swirl.
              </p>
            </div>
            <div className="pt-space-md flex items-center justify-between">
              <span className="font-label-md text-label-md text-primary font-bold">
                Use code: GELATOFREE
              </span>
              <button
                type="button"
                onClick={() => applyCoupon('GELATOFREE')}
                className="px-space-sm py-1 rounded bg-primary hover:bg-primary-container text-on-primary font-label-sm text-label-sm transition-colors"
              >
                Apply
              </button>
            </div>
          </div>

          {/* Bento 4 */}
          <div className="md:col-span-7 rounded-2xl bg-tertiary text-on-tertiary p-space-lg flex flex-col sm:flex-row items-center justify-between gap-space-md shadow-sm">
            <div className="flex flex-col gap-space-xs">
              <div className="flex items-center gap-space-xs">
                <span className="material-symbols-outlined text-secondary-fixed text-[20px]">
                  bolt
                </span>
                <span className="font-label-sm text-label-sm text-tertiary-fixed font-bold tracking-widest uppercase">
                  FLASH+ CLUB EXCLUSIVE
                </span>
              </div>
              <h4 className="font-headline-md text-headline-md text-on-tertiary">
                Weekend Delivery Pass
              </h4>
              <p className="font-body-sm text-body-sm text-on-tertiary/90">
                Unlimited free deliveries, zero surge fee, and priority EV dispatch.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveView('membership')}
              className="px-space-lg py-space-xs bg-surface-container-lowest text-tertiary hover:bg-surface-container font-label-md text-label-md rounded-xl whitespace-nowrap shadow-sm transition-colors"
            >
              {hasFlashPlus ? 'Pass Active ✓' : 'Claim for ₹49'}
            </button>
          </div>
        </div>
      </section>

      {/* 5. FRESH TODAY: Karnataka Farm Showcase */}
      <section
        className="w-full mb-space-xl p-space-lg rounded-2xl bg-surface-container-lowest shadow-sm border border-[#EBECEF] flex flex-col gap-space-md"
        id="fresh-section"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-space-xs">
          <div>
            <span className="font-label-sm text-label-sm text-secondary font-bold uppercase tracking-wider">
              Direct from Devanahalli &amp; Doddaballapura
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
              Fresh Karnataka Harvest Today • Picked 4:00 AM
            </h2>
          </div>
          <button
            type="button"
            onClick={() => openCategoryAisle('fruits-veggies')}
            className="font-label-md text-label-md text-primary hover:text-primary-container flex items-center gap-1 transition-colors"
          >
            View all 120+ farm picks →
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-space-md">
          {harvestProducts.map((product) => (
            <ProductCard key={product.id} product={product} variant="harvest" />
          ))}
        </div>
      </section>

      {/* 6. FLASH DEALS: LIVE COUNTDOWN DROP */}
      <section className="w-full mb-space-xl p-space-lg rounded-2xl bg-gradient-to-r from-surface-container-lowest via-primary-fixed/10 to-surface-container-low shadow-sm border border-[#EBECEF] flex flex-col gap-space-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-sm">
          <div className="flex items-center gap-space-sm">
            <span className="px-3 py-1 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm font-extrabold flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">local_fire_department</span>
              FLASH DROP
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
              Deals that disappear fast
            </h2>
          </div>

          <div className="flex items-center gap-space-xs bg-inverse-surface text-inverse-on-surface px-space-md py-space-xs rounded-xl self-start md:self-auto shadow-sm">
            <span className="font-label-sm text-label-sm text-primary-fixed uppercase font-bold">
              Ends in
            </span>
            <span className="font-headline-sm text-headline-sm font-mono tracking-wider text-secondary-fixed tnum">
              {formattedCountdown}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
          {flashDeals.map((deal) => {
            const qty = cart[deal.id] || 0;
            return (
              <div
                key={deal.id}
                role="button"
                tabIndex={0}
                onClick={() => setQuickViewProduct(deal)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setQuickViewProduct(deal);
                  }
                }}
                className="bg-surface-container-lowest p-space-md rounded-2xl shadow-sm border border-[#EBECEF] hover:shadow-md transition-all flex flex-col justify-between cursor-pointer text-left group"
              >
                <div className="relative w-full aspect-video rounded-xl bg-surface-container-low overflow-hidden mb-space-sm">
                  {deal.discountBadge && (
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-error text-on-error font-label-sm text-label-sm font-bold z-10">
                      {deal.discountBadge}
                    </span>
                  )}
                  <img
                    src={deal.image}
                    alt={deal.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-label-sm text-label-sm text-error font-bold flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">timer</span>
                    Only {deal.stockLeft} left in nearby store
                  </span>
                  <h4 className="font-headline-sm text-headline-sm text-on-surface line-clamp-1">
                    {deal.name}
                  </h4>
                  <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden my-1">
                    <div
                      className="bg-primary-container h-full transition-all"
                      style={{ width: `${deal.claimedPercent}%` }}
                    />
                  </div>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    {deal.claimedPercent}% claimed by {selectedLocation.area.split(',')[0]}
                  </span>
                  <div className="flex items-center justify-between mt-space-sm">
                    <div className="flex items-baseline gap-space-xs tnum">
                      <span className="font-headline-sm text-headline-sm text-on-surface font-extrabold">
                        ₹{deal.price}
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant line-through">
                        ₹{deal.mrp}
                      </span>
                    </div>
                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(deal.id);
                        }}
                        className="px-space-md py-1.5 rounded-lg bg-primary-container text-on-primary font-label-md text-label-md hover:bg-primary transition-colors"
                      >
                        Claim
                      </button>
                    ) : (
                      <QtyStepper
                        quantity={qty}
                        onAdd={() => addToCart(deal.id)}
                        onDecrement={() => decrementFromCart(deal.id)}
                      />
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. SHOP BY NEED: Lifestyle Curations */}
      <section className="w-full mb-space-xl flex flex-col gap-space-md">
        <div className="flex flex-col">
          <span className="font-label-sm text-label-sm text-primary font-bold uppercase tracking-wider">
            Moments &amp; Routines
          </span>
          <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
            Curated for Your Day
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-space-md">
          {CURATED_MOMENTS.map((moment) => (
            <button
              key={moment.id}
              type="button"
              onClick={() => {
                setSelectedCategory(moment.filterCategory);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group relative rounded-2xl overflow-hidden aspect-[4/5] bg-surface-container-high p-space-md flex flex-col justify-end text-left text-on-primary shadow-sm"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface via-inverse-surface/40 to-transparent z-10" />
              <img
                src={moment.image}
                alt={moment.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="relative z-20 flex flex-col gap-1">
                <span
                  className={`px-2 py-0.5 rounded font-label-sm text-label-sm self-start font-bold ${moment.badgeColor}`}
                >
                  {moment.badge}
                </span>
                <h3 className="font-headline-md text-headline-md leading-snug text-white">
                  {moment.title}
                </h3>
                <span className="font-body-sm text-body-sm text-inverse-on-surface/90">
                  {moment.subtitle}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 8. UNDER ₹199 EVERYDAY VALUE */}
      <section className="w-full mb-space-xl flex flex-col gap-space-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-space-sm">
            <div className="w-8 h-8 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed font-bold">
              ₹
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
              Everyday Value Under ₹199
            </h2>
          </div>
          <span className="font-body-sm text-body-sm text-on-surface-variant hidden sm:inline">
            Pantry essentials at guaranteed lowest prices
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-space-sm">
          {valueProducts.map((product) => (
            <ProductCard key={product.id} product={product} variant="value" />
          ))}
        </div>
      </section>

      {/* 9. WHY FLASHBASKET: Trust & Logistics Excellence */}
      <section className="w-full mb-space-xl p-space-xl rounded-2xl bg-surface-container-lowest shadow-sm border border-[#EBECEF] flex flex-col gap-space-lg">
        <div className="text-center max-w-xl mx-auto flex flex-col gap-space-xs">
          <span className="font-label-sm text-label-sm text-primary font-bold uppercase tracking-widest">
            Built for High Velocity
          </span>
          <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
            The Flash Delivery Engine
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            No gimmicks. We engineer dark stores every 1.8 kilometers to bring your orders safely in
            minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
          {[
            {
              icon: 'timer',
              bg: 'bg-primary-fixed',
              text: 'text-primary',
              title: '10–15 Min Precision',
              desc: 'Dense network of AI-managed micro-warehouses situated within 1.8km radius of every delivery pincode.',
            },
            {
              icon: 'sanitizer',
              bg: 'bg-secondary-fixed/40',
              text: 'text-secondary',
              title: 'Zero-Bruise Guarantee',
              desc: 'Multi-compartment insulated thermal panniers keep dairy sub-4°C and ensure tomatoes and berries arrive intact.',
            },
            {
              icon: 'navigation',
              bg: 'bg-tertiary-fixed',
              text: 'text-tertiary',
              title: 'Meter-by-Meter GPS',
              desc: 'Real-time live telemetry tracking with accurate second-level ETAs right to your apartment gate.',
            },
            {
              icon: 'currency_rupee',
              bg: 'bg-primary-fixed',
              text: 'text-primary',
              title: 'No Questions Returns',
              desc: 'Unsatisfied with produce quality? Instant one-tap refund processed directly to your UPI in under 60 seconds.',
            },
            {
              icon: 'inventory_2',
              bg: 'bg-secondary-fixed/40',
              text: 'text-secondary',
              title: '15,000+ Curated SKUs',
              desc: 'From regional everyday Nandini curd and fresh curry leaves to imported matcha and organic sourdough.',
            },
            {
              icon: 'lock_clock',
              bg: 'bg-tertiary-fixed',
              text: 'text-tertiary',
              title: 'Zero Surge Pricing',
              desc: 'Rain, thunderstorms, or 2 AM cravings—we charge transparent standard delivery fees with no arbitrary surges.',
            },
          ].map((pillar) => (
            <div
              key={pillar.title}
              className="flex gap-space-md items-start p-space-sm rounded-xl bg-surface-container-low/50"
            >
              <div
                className={`w-12 h-12 rounded-xl ${pillar.bg} flex items-center justify-center flex-shrink-0 ${pillar.text}`}
              >
                <span className="material-symbols-outlined text-[26px]">{pillar.icon}</span>
              </div>
              <div className="flex flex-col">
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  {pillar.title}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  {pillar.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 10. HOW IT WORKS */}
      <section className="w-full mb-space-xl flex flex-col gap-space-lg">
        <div className="flex flex-col items-center text-center">
          <span className="font-label-sm text-label-sm text-primary font-bold uppercase tracking-widest">
            Speed by Architecture
          </span>
          <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
            How your order reaches in 11 minutes
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
          <div className="p-space-lg rounded-2xl bg-surface-container-lowest shadow-sm border border-[#EBECEF] flex flex-col gap-space-sm">
            <span className="font-headline-xl text-headline-xl text-primary/20 font-black">01</span>
            <h3 className="font-headline-sm text-headline-sm text-on-surface">
              Smart Search &amp; Tap
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Instant localized catalog suggestions. One-tap payment via saved UPI, cards or Apple
              Pay in under 4 seconds.
            </p>
            <div className="pt-space-xs flex items-center gap-2 text-primary font-label-sm text-label-sm">
              <span className="material-symbols-outlined text-[16px]">touch_app</span> 0 to 30
              Seconds
            </div>
          </div>

          <div className="p-space-lg rounded-2xl bg-surface-container-lowest shadow-sm border border-[#EBECEF] flex flex-col gap-space-sm">
            <span className="font-headline-xl text-headline-xl text-secondary/20 font-black">
              02
            </span>
            <h3 className="font-headline-sm text-headline-sm text-on-surface">
              90-Sec Darkstore Picking
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Robotic bin navigation routes store picker to all 3-10 items along the optimal walking
              trail in &lt; 90 seconds.
            </p>
            <div className="pt-space-xs flex items-center gap-2 text-secondary font-label-sm text-label-sm">
              <span className="material-symbols-outlined text-[16px]">qr_code_scanner</span> 30 Sec
              to 2.5 Mins
            </div>
          </div>

          <div className="p-space-lg rounded-2xl bg-surface-container-lowest shadow-sm border border-[#EBECEF] flex flex-col gap-space-sm">
            <span className="font-headline-xl text-headline-xl text-tertiary/20 font-black">
              03
            </span>
            <h3 className="font-headline-sm text-headline-sm text-on-surface">8-Minute EV Dash</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Assigned electric two-wheeler departs immediately via optimized side-street lanes
              straight to your security lobby.
            </p>
            <div className="pt-space-xs flex items-center gap-2 text-tertiary font-label-sm text-label-sm">
              <span className="material-symbols-outlined text-[16px]">electric_scooter</span> 2.5 to
              11 Mins
            </div>
          </div>
        </div>
      </section>

      {/* 11. REAL INDIAN CUSTOMER STORIES */}
      <section className="w-full mb-space-xl flex flex-col gap-space-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex flex-col">
            <span className="font-label-sm text-label-sm text-secondary font-bold uppercase tracking-wider">
              Verified Purchase Stories
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
              Loved across Bangalore, Mumbai &amp; NCR
            </h2>
          </div>
          <div className="flex items-center gap-1 text-on-surface font-headline-sm text-headline-sm">
            <span className="material-symbols-outlined filled text-primary text-[20px]">star</span>
            <span>4.8 / 5.0</span>
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              (92,000+ app reviews)
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
          <div className="p-space-lg rounded-2xl bg-surface-container-lowest shadow-sm border border-[#EBECEF] flex flex-col justify-between gap-space-md">
            <div className="flex flex-col gap-space-xs">
              <div className="flex items-center gap-1 text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="material-symbols-outlined filled text-[18px]">
                    star
                  </span>
                ))}
              </div>
              <p className="font-body-md text-body-md text-on-surface font-medium leading-snug">
                &ldquo;Had guests arrive unexpectedly on Sunday night. Ordered paneer, curd,
                coriander, and club sodas—rider rang the bell in exactly 9 minutes! Saved dinner
                prep in 12 mins flat.&rdquo;
              </p>
            </div>
            <div className="flex items-center gap-space-sm pt-space-xs border-t border-surface-container">
              <img
                alt="Rohan Verma"
                className="w-10 h-10 rounded-full object-cover shadow-sm"
                src={PROFILE_AVATAR}
              />
              <div className="flex flex-col">
                <span className="font-label-md text-label-md text-on-surface font-bold">
                  Rohan Verma
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Indiranagar 100ft Rd, Bengaluru
                </span>
              </div>
            </div>
          </div>

          <div className="p-space-lg rounded-2xl bg-surface-container-lowest shadow-sm border border-[#EBECEF] flex flex-col justify-between gap-space-md">
            <div className="flex flex-col gap-space-xs">
              <div className="flex items-center gap-1 text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="material-symbols-outlined filled text-[18px]">
                    star
                  </span>
                ))}
              </div>
              <p className="font-body-md text-body-md text-on-surface font-medium leading-snug">
                &ldquo;The cold-chain transit actually works. Ordered Epigamia Greek yogurt and
                fresh milk in the peak Mumbai heat—it arrived ice cold with frost on the lid.
                Won&apos;t use regular stores again.&rdquo;
              </p>
            </div>
            <div className="flex items-center gap-space-sm pt-space-xs border-t border-surface-container">
              <div className="w-10 h-10 rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center font-bold">
                AK
              </div>
              <div className="flex flex-col">
                <span className="font-label-md text-label-md text-on-surface font-bold">
                  Ananya Kulkarni
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Hiranandani Gardens, Powai
                </span>
              </div>
            </div>
          </div>

          <div className="p-space-lg rounded-2xl bg-surface-container-lowest shadow-sm border border-[#EBECEF] flex flex-col justify-between gap-space-md">
            <div className="flex flex-col gap-space-xs">
              <div className="flex items-center gap-1 text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="material-symbols-outlined filled text-[18px]">
                    star
                  </span>
                ))}
              </div>
              <p className="font-body-md text-body-md text-on-surface font-medium leading-snug">
                &ldquo;Alphonso mangoes are legit GI-certified. No sour surprise, properly ripe and
                fragrant. FLASH+ pass paid for itself within two weekends with zero delivery
                fees.&rdquo;
              </p>
            </div>
            <div className="flex items-center gap-space-sm pt-space-xs border-t border-surface-container">
              <div className="w-10 h-10 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center font-bold">
                VS
              </div>
              <div className="flex flex-col">
                <span className="font-label-md text-label-md text-on-surface font-bold">
                  Vikramaditya Sahni
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  DLF Phase 5, Gurugram
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. FLASH+ MEMBERSHIP & MOBILE APP PROMO */}
      <section className="w-full mb-space-xl grid grid-cols-1 lg:grid-cols-12 gap-space-md" id="membership-section">
        <div className="lg:col-span-7 rounded-2xl bg-gradient-to-br from-tertiary to-[#232599] text-on-tertiary p-space-lg md:p-space-xl flex flex-col justify-between shadow-sm relative overflow-hidden">
          <div className="relative z-10 flex flex-col gap-space-sm">
            <div className="flex items-center gap-space-xs">
              <span className="px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-black tracking-widest uppercase">
                FLASH+ CLUB
              </span>
              <span className="text-tertiary-fixed font-label-sm text-label-sm">
                ⚡ VIP FAST LANE
              </span>
            </div>
            <h3 className="font-headline-xl text-headline-xl text-on-tertiary leading-tight">
              Zero Delivery Fee.
              <br />
              On Every Single Order.
            </h3>
            <p className="font-body-md text-body-md text-on-tertiary/90 max-w-md">
              Join 45,000+ members saving ₹2,400+ every month with free deliveries on orders above
              ₹99, zero rain surge fees, and 5% instant cashback coins.
            </p>
            <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
              <button
                type="button"
                onClick={activateFlashPlus}
                className="px-space-xl py-space-sm bg-surface-container-lowest text-tertiary hover:bg-surface-container font-label-lg text-label-lg rounded-xl shadow-sm transition-colors"
              >
                {hasFlashPlus ? 'FLASH+ Active ✓' : 'Start 30-Day Free Trial'}
              </button>
              <span className="font-label-md text-label-md text-tertiary-fixed">
                Then ₹99 / 3 months
              </span>
            </div>
          </div>
          <div className="relative z-10 flex flex-wrap items-center gap-space-lg pt-space-lg">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary-fixed text-[20px]">
                check_circle
              </span>
              <span className="font-body-sm text-body-sm">Zero surge fees</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary-fixed text-[20px]">
                check_circle
              </span>
              <span className="font-body-sm text-body-sm">Priority darkstore picking</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary-fixed text-[20px]">
                check_circle
              </span>
              <span className="font-body-sm text-body-sm">5% Cashback</span>
            </div>
          </div>
        </div>

        {/* App QR & Download */}
        <div className="lg:col-span-5 rounded-2xl bg-surface-container-lowest p-space-lg flex flex-col justify-between shadow-sm border border-[#EBECEF]">
          <div className="flex flex-col gap-space-xs">
            <span className="font-label-sm text-label-sm text-primary font-bold uppercase tracking-wider">
              Fastest Checkout
            </span>
            <h3 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
              Scan &amp; Order on App
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Get live satellite rider tracking, Siri/Google voice shortcuts, and exclusive 1-min
              flash deals.
            </p>
          </div>

          <div className="flex items-center gap-space-md py-space-md">
            <div className="w-28 h-28 bg-surface-container-high rounded-xl p-2 flex items-center justify-center flex-shrink-0 shadow-sm">
              <svg className="w-full h-full text-on-surface" fill="currentColor" viewBox="0 0 100 100">
                <path d="M10 10h30v30h-30zM15 15v20h20v-20zM60 10h30v30h-30zM65 15v20h20v-20zM10 60h30v30h-30zM15 65v20h20v-20zM22 22h6v6h-6zM72 22h6v6h-6zM22 72h6v6h-6zM50 10h5v15h-5zM50 35h5v25h-5zM60 55h15v5h-15zM80 50h10v20h-10zM60 75h20v5h-20zM85 85h5v5h-5zM50 70h5v20h-5zM70 85h10v5h-10zM60 65h5v5h-5z" />
              </svg>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-label-md text-label-md text-on-surface font-bold">
                Scan with phone camera
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                Instant deep link to install FLASHBASKET on iOS &amp; Android.
              </span>
              <span className="font-label-sm text-label-sm text-secondary font-bold">
                ⚡ ₹100 OFF FIRST APP ORDER
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-space-sm pt-space-xs">
            <button
              type="button"
              onClick={() => showToast('📱 Opening Apple App Store...')}
              className="p-space-xs rounded-xl bg-surface-container-low flex items-center gap-space-xs hover:bg-surface-container transition-colors text-left"
            >
              <span className="material-symbols-outlined text-[24px]">shop</span>
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-on-surface-variant leading-none">
                  Download
                </span>
                <span className="font-label-md text-label-md text-on-surface">App Store</span>
              </div>
            </button>
            <button
              type="button"
              onClick={() => showToast('🤖 Opening Google Play Store...')}
              className="p-space-xs rounded-xl bg-surface-container-low flex items-center gap-space-xs hover:bg-surface-container transition-colors text-left"
            >
              <span className="material-symbols-outlined text-[24px]">android</span>
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-on-surface-variant leading-none">
                  Get it on
                </span>
                <span className="font-label-md text-label-md text-on-surface">Google Play</span>
              </div>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
