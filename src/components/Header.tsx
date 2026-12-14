import React from 'react';
import { NAV_AISLES, PROFILE_AVATAR } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export const BrandLogoMark: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <rect width="40" height="40" rx="12" fill="#FF4B12" />
    <path
      d="M12 18H28L25.5 30C25.2 31.5 24 32.5 22.5 32.5H17.5C16 32.5 14.8 31.5 14.5 30L12 18Z"
      stroke="#FFFFFF"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15 18L18 11C18.5 10 19.5 9.5 20.5 9.5C21.5 9.5 22.5 10 23 11L26 18"
      stroke="#FFFFFF"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M21 16L17.5 24H21.5L19 30L25 22H21L23 16H21Z"
      fill="#FFF200"
      stroke="#FF4B12"
      strokeWidth="0.8"
    />
  </svg>
);

export const Header: React.FC = () => {
  const {
    activeView,
    setActiveView,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    selectedLocation,
    totalItemsCount,
    grandTotal,
    setCartOpen,
    setLocationModalOpen,
    hasFlashPlus,
    showToast,
  } = useStore();

  const handleHomeReset = () => {
    setActiveView('storefront');
    setSelectedCategory(null);
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTrendingClick = (term: string) => {
    setActiveView('storefront');
    setSelectedCategory(null);
    setSearchQuery(term);
  };

  const handleVoiceSearch = () => {
    const samples = ['Alphonso', 'Cold Brew', 'Paneer', 'Chilled Milk'];
    const pick = samples[Math.floor(Math.random() * samples.length)];
    setActiveView('storefront');
    setSelectedCategory(null);
    setSearchQuery(pick);
    showToast(`🎙️ Voice search matched: "${pick}"`);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-surface-container-lowest border-b border-surface-container-highest shadow-[0_1px_4px_rgba(26,28,31,0.04)]">
      {/* Row 1: Brand + (Desktop Search & Location) + Orders/Profile/Basket */}
      <div className="h-16 md:h-20 w-full max-w-[1240px] mx-auto px-3 sm:px-margin flex items-center justify-between gap-2 md:gap-gutter">
        {/* Brand & Desktop Location */}
        <div className="flex items-center gap-space-sm lg:gap-space-lg flex-shrink-0 min-w-0">
          <button
            type="button"
            onClick={handleHomeReset}
            className="flex items-center gap-2 text-left group focus:outline-none"
          >
            <BrandLogoMark className="h-8 w-8 md:h-9 md:w-9 flex-shrink-0 group-hover:scale-105 transition-transform" />
            <span className="text-[15px] sm:text-[16px] text-primary uppercase tracking-tight font-extrabold">
              FLASHBASKET
            </span>
          </button>

          <button
            type="button"
            onClick={() => setLocationModalOpen(true)}
            className="hidden md:flex items-center gap-space-xs px-space-md py-space-xs bg-surface-container-low hover:bg-surface-container transition-colors rounded-full border border-surface-container-highest text-left group"
          >
            <span className="material-symbols-outlined text-primary text-[20px]">location_on</span>
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-1">
                <span className="inline-block px-1.5 py-0.5 rounded-full bg-on-surface text-surface-container-lowest font-label-sm text-label-sm tnum whitespace-nowrap">
                  ⚡ {selectedLocation.etaMins} Mins
                </span>
                Deliver to
              </span>
              <span className="font-label-md text-label-md text-on-surface truncate max-w-[150px] lg:max-w-[175px]">
                {selectedLocation.area}
              </span>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant group-hover:text-on-surface text-[18px]">
              expand_more
            </span>
          </button>
        </div>

        {/* Desktop Search Bar + Trending */}
        <div className="hidden md:flex flex-1 max-w-[560px] mx-gutter-sm flex-col justify-center gap-1">
          <div className="flex items-center w-full bg-surface-container-low rounded-xl px-space-md py-space-xs border border-surface-container-highest focus-within:border-primary transition-all">
            <span className="material-symbols-outlined text-on-surface-variant text-[20px] mr-space-xs">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (activeView !== 'storefront') setActiveView('storefront');
              }}
              placeholder="Search for fresh mangoes, curd, cold brew, snacks & essentials..."
              className="w-full bg-transparent font-body-sm text-body-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none"
              aria-label="Search groceries"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="flex items-center justify-center p-1 text-on-surface-variant hover:text-on-surface rounded-full"
                title="Clear search"
              >
                <span className="material-symbols-outlined text-[16px]">close</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleVoiceSearch}
              className="flex items-center justify-center p-space-xs text-on-surface-variant hover:text-primary rounded-full transition-colors"
              title="Voice search"
            >
              <span className="material-symbols-outlined text-[18px]">mic</span>
            </button>
          </div>
          <div className="hidden xl:flex items-center gap-space-xs pl-space-xs">
            <span className="font-label-sm text-label-sm text-on-surface-variant">Trending:</span>
            {['Chilled Milk', 'Alphonso', 'Avocado'].map((term, idx) => (
              <React.Fragment key={term}>
                {idx > 0 && (
                  <span className="font-label-sm text-label-sm text-on-surface-variant">•</span>
                )}
                <button
                  type="button"
                  onClick={() => handleTrendingClick(term)}
                  className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors"
                >
                  {term}
                </button>
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Orders, Profile, Basket */}
        <div className="flex items-center gap-1.5 sm:gap-space-sm flex-shrink-0">
          <button
            type="button"
            onClick={() => setActiveView('orders')}
            aria-label="Orders"
            className={`flex items-center gap-space-xs p-2 sm:px-space-sm sm:py-space-xs rounded-lg transition-colors ${
              activeView === 'orders'
                ? 'bg-surface-container-high text-on-surface font-bold'
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
            }`}
          >
            <span className="material-symbols-outlined text-[20px]">receipt_long</span>
            <span className="font-label-md text-label-md hidden lg:inline">Orders</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveView('profile')}
            aria-label="Account Profile"
            className={`flex items-center gap-space-xs p-1 sm:px-space-sm sm:py-space-xs rounded-lg transition-colors ${
              activeView === 'profile'
                ? 'bg-surface-container-high text-on-surface'
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
            }`}
          >
            <img
              alt="Rohan Verma"
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover"
              src={PROFILE_AVATAR}
            />
            <div className="hidden lg:flex flex-col text-left">
              <span className="font-label-sm text-label-sm text-on-surface-variant">Hi, Rohan</span>
              <span className="font-label-md text-label-md text-on-surface">Account</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="flex items-center gap-1.5 sm:gap-space-sm bg-primary-container text-on-primary-container px-2.5 sm:px-space-md py-2 sm:py-space-sm rounded-xl font-label-md sm:font-label-lg text-label-md sm:text-label-lg hover:bg-primary transition-colors shadow-sm tnum"
          >
            <span className="material-symbols-outlined text-[18px] sm:text-[20px]">
              shopping_bag
            </span>
            <span className="whitespace-nowrap sm:hidden">
              {totalItemsCount === 0 ? 'Basket' : `${totalItemsCount} • ₹${grandTotal}`}
            </span>
            <span className="whitespace-nowrap hidden sm:inline">
              {totalItemsCount === 0
                ? 'My Basket'
                : `${totalItemsCount} ${totalItemsCount === 1 ? 'item' : 'items'} • ₹${grandTotal}`}
            </span>
            <span className="material-symbols-outlined text-[18px] hidden sm:inline">
              arrow_forward
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Row 2: Tappable Location Pill + Full-Width Search Bar */}
      <div className="md:hidden w-full max-w-[1240px] mx-auto px-3 pb-2.5 flex flex-col gap-2">
        <button
          type="button"
          onClick={() => setLocationModalOpen(true)}
          className="w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-surface-container-low border border-surface-container-highest text-left"
        >
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="material-symbols-outlined text-primary text-[18px] flex-shrink-0">
              location_on
            </span>
            <span className="px-1.5 py-0.5 rounded-full bg-on-surface text-surface-container-lowest font-label-sm text-label-sm whitespace-nowrap flex-shrink-0 tnum">
              ⚡ {selectedLocation.etaMins}m
            </span>
            <span className="font-label-md text-label-md text-on-surface truncate">
              {selectedLocation.area}, {selectedLocation.city}
            </span>
          </div>
          <span className="material-symbols-outlined text-on-surface-variant text-[18px] flex-shrink-0">
            expand_more
          </span>
        </button>

        <div className="flex items-center w-full bg-surface-container-low rounded-xl px-3 py-1.5 border border-surface-container-highest focus-within:border-primary transition-all">
          <span className="material-symbols-outlined text-on-surface-variant text-[20px] mr-1.5">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (activeView !== 'storefront') setActiveView('storefront');
            }}
            placeholder="Search mangoes, curd, cold brew, snacks..."
            className="w-full bg-transparent font-body-sm text-body-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none"
            aria-label="Search groceries"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="flex items-center justify-center p-1 text-on-surface-variant hover:text-on-surface rounded-full"
              title="Clear search"
            >
              <span className="material-symbols-outlined text-[16px]">close</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleVoiceSearch}
            className="flex items-center justify-center p-1 text-on-surface-variant hover:text-primary rounded-full transition-colors"
            title="Voice search"
          >
            <span className="material-symbols-outlined text-[18px]">mic</span>
          </button>
        </div>
      </div>

      {/* Category Aisle Bar */}
      <nav
        aria-label="Store Aisles"
        className="h-11 w-full max-w-[1240px] mx-auto px-3 sm:px-margin flex items-center justify-between border-t border-surface-container-highest overflow-x-auto no-scrollbar gap-space-sm"
      >
        <div className="flex items-center gap-space-xs sm:gap-space-sm flex-shrink-0">
          {NAV_AISLES.map((aisle) => {
            const isActive = activeView === 'storefront' && selectedCategory === aisle.id;
            return (
              <button
                key={aisle.id}
                type="button"
                onClick={() => {
                  setActiveView('storefront');
                  setSearchQuery('');
                  setSelectedCategory(isActive ? null : aisle.id);
                }}
                className={`transition-colors py-1 px-2.5 whitespace-nowrap rounded-lg text-body-sm ${
                  isActive
                    ? 'bg-primary-container text-on-primary-container font-bold'
                    : 'bg-surface-container-high/80 hover:bg-surface-container-high text-on-surface font-semibold'
                }`}
              >
                {aisle.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center pl-space-sm flex-shrink-0">
          <button
            type="button"
            onClick={() => setActiveView('membership')}
            className={`font-label-sm text-label-sm px-space-sm py-1 rounded-full whitespace-nowrap flex items-center gap-1 transition-colors ${
              hasFlashPlus
                ? 'bg-secondary text-on-secondary'
                : 'bg-tertiary text-on-tertiary hover:bg-tertiary-container hover:text-on-tertiary-container'
            }`}
          >
            {hasFlashPlus ? 'FLASH+ ACTIVE ⚡ FREE DELIVERY' : 'FLASH+ ⚡ FREE DELIVERY'}
          </button>
        </div>
      </nav>
    </header>
  );
};
