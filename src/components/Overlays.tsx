import React, { useEffect, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, DELIVERY_LOCATIONS, PRODUCTS } from '../data/catalog';

export const Overlays: React.FC = () => {
  const {
    cart,
    cartLines,
    totalItemsCount,
    itemsSubtotal,
    handlingFee,
    deliveryFee,
    couponCode,
    couponDiscount,
    grandTotal,
    addToCart,
    decrementFromCart,
    applyCoupon,
    removeCoupon,
    isCartOpen,
    setCartOpen,
    isTrackingOpen,
    setTrackingOpen,
    isLocationModalOpen,
    setLocationModalOpen,
    quickViewProduct,
    setQuickViewProduct,
    setSelectedCategory,
    activeView,
    setActiveView,
    selectedLocation,
    setSelectedLocation,
    hasFlashPlus,
    activeOrder,
    toastMessage,
    showToast,
  } = useStore();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setQuickViewProduct(null);
        setLocationModalOpen(false);
        setTrackingOpen(false);
        setCartOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setQuickViewProduct, setLocationModalOpen, setTrackingOpen, setCartOpen]);

  const quickViewCategory = quickViewProduct
    ? CATEGORIES.find((c) => c.id === quickViewProduct.category)
    : null;
  const quickViewQty = quickViewProduct ? cart[quickViewProduct.id] || 0 : 0;
  const relatedProducts = quickViewProduct
    ? PRODUCTS.filter(
        (p) => p.category === quickViewProduct.category && p.id !== quickViewProduct.id
      ).slice(0, 3)
    : [];

  const [couponInput, setCouponInput] = useState('FLASHFIRST');
  const freeThreshold = 520;
  const remainingForFree = Math.max(0, freeThreshold - itemsSubtotal);
  const progressPct = Math.min(100, Math.round((itemsSubtotal / freeThreshold) * 100));

  return (
    <>
      {/* FLOATING ORDER TRACKING PILL & BASKET STRIP (Bottom Right) */}
      {(activeOrder || totalItemsCount > 0) &&
        activeView !== 'payment' &&
        activeView !== 'confirmation' && (
        <div className="fixed bottom-3 right-3 left-3 sm:left-auto sm:bottom-5 sm:right-5 z-30 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2">
          {activeOrder && (
            <button
              type="button"
              onClick={() => setTrackingOpen(true)}
              className="flex items-center justify-between sm:justify-start gap-space-sm p-space-xs pr-space-md bg-inverse-surface text-inverse-on-surface rounded-2xl shadow-xl hover:scale-[1.02] transition-all group border border-outline/20"
            >
              <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-on-secondary">
                <span className="material-symbols-outlined text-[22px]">moped</span>
              </div>
              <div className="flex flex-col text-left">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-secondary-fixed animate-ping" />
                  <span className="font-label-sm text-label-sm text-secondary-fixed font-bold">
                    Rider arriving in {selectedLocation.etaMins} mins
                  </span>
                </div>
                <span className="font-label-md text-label-md text-inverse-on-surface">
                  Order #{activeOrder.id} ({activeOrder.items.length}{' '}
                  {activeOrder.items.length === 1 ? 'item' : 'items'})
                </span>
              </div>
              <span className="material-symbols-outlined text-inverse-on-surface/70 group-hover:text-inverse-on-surface text-[18px]">
                open_in_new
              </span>
            </button>
          )}

          {totalItemsCount > 0 && (
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="flex items-center gap-space-xs bg-primary-container hover:bg-primary text-on-primary px-space-md py-3 rounded-2xl shadow-xl font-label-md text-label-md transition-colors tnum"
            >
              <span>
                View Basket ({totalItemsCount}) • ₹{grandTotal}
              </span>
              <span className="material-symbols-outlined text-[16px]">chevron_right</span>
            </button>
          )}
        </div>
      )}

      {/* LIVE DISPATCH TELEMETRY MODAL */}
      {isTrackingOpen && (
        <div
          className="fixed inset-0 z-50 bg-on-surface/40 backdrop-blur-sm flex items-center justify-center p-space-md"
          onClick={() => setTrackingOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-surface-container-lowest rounded-2xl shadow-xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-space-md bg-surface-container-low flex items-center justify-between">
              <div className="flex items-center gap-space-sm">
                <span className="w-3 h-3 rounded-full bg-secondary animate-pulse" />
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  {activeOrder
                    ? `Order #${activeOrder.id} Live Dispatch`
                    : `${selectedLocation.darkstoreName} • Live Fleet Telemetry`}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setTrackingOpen(false)}
                className="w-8 h-8 rounded-full bg-surface-container hover:bg-surface-container-highest flex items-center justify-center text-on-surface"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            {/* Map Mockup */}
            <div className="w-full h-48 bg-surface-container relative flex items-center justify-center overflow-hidden">
              <svg
                className="absolute inset-0 w-full h-full text-outline-variant/40"
                viewBox="0 0 500 200"
                preserveAspectRatio="none"
              >
                <path
                  d="M 20 180 Q 150 40 280 120 T 480 30"
                  fill="none"
                  stroke="currentColor"
                  strokeDasharray="6,6"
                  strokeWidth="4"
                />
                <path
                  d="M 120 190 L 280 120 L 400 60"
                  fill="none"
                  stroke="#ac2d00"
                  strokeWidth="4"
                />
              </svg>
              <div
                className="absolute z-10 flex flex-col items-center animate-bounce"
                style={{ top: '40%', left: '48%' }}
              >
                <div className="px-2 py-0.5 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm shadow-md whitespace-nowrap">
                  {activeOrder
                    ? `${activeOrder.riderName} (${activeOrder.riderVehicle})`
                    : `${selectedLocation.evRiders} EV Riders Ready`}
                </div>
                <span className="material-symbols-outlined text-primary text-[32px] drop-shadow">
                  two_wheeler
                </span>
              </div>
              <div
                className="absolute z-10 flex flex-col items-center"
                style={{ top: '15%', right: '15%' }}
              >
                <span className="material-symbols-outlined text-secondary text-[28px]">
                  home_pin
                </span>
                <span className="font-label-sm text-label-sm text-on-surface bg-surface-container-lowest px-1.5 py-0.5 rounded shadow">
                  You
                </span>
              </div>
            </div>

            {/* Status Details */}
            {activeOrder ? (
              <div className="p-space-lg flex flex-col gap-space-md">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="font-label-sm text-label-sm text-secondary font-bold">
                      ESTIMATED ARRIVAL
                    </span>
                    <span className="font-headline-lg text-headline-lg text-on-surface font-extrabold tnum">
                      {activeOrder.etaText}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      showToast(`📞 Connecting masked call to ${activeOrder.riderName}...`)
                    }
                    className="px-space-md py-space-xs rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface font-label-md text-label-md flex items-center gap-1 shadow-sm"
                  >
                    <span className="material-symbols-outlined text-secondary text-[18px]">
                      call
                    </span>
                    Call Rider
                  </button>
                </div>

                <div className="grid grid-cols-4 gap-2 pt-space-xs">
                  <div className="flex flex-col items-center text-center gap-1">
                    <div className="w-7 h-7 rounded-full bg-secondary text-on-secondary flex items-center justify-center">
                      <span className="material-symbols-outlined text-[16px]">check</span>
                    </div>
                    <span className="font-label-sm text-label-sm text-on-surface">Placed</span>
                    <span className="text-[10px] text-on-surface-variant">
                      {activeOrder.placedAt}
                    </span>
                  </div>
                  <div className="flex flex-col items-center text-center gap-1">
                    <div className="w-7 h-7 rounded-full bg-secondary text-on-secondary flex items-center justify-center">
                      <span className="material-symbols-outlined text-[16px]">check</span>
                    </div>
                    <span className="font-label-sm text-label-sm text-on-surface">Packed</span>
                    <span className="text-[10px] text-on-surface-variant">90s</span>
                  </div>
                  <div className="flex flex-col items-center text-center gap-1">
                    <div className="w-7 h-7 rounded-full bg-primary-container text-on-primary flex items-center justify-center animate-pulse">
                      <span className="material-symbols-outlined text-[16px]">moped</span>
                    </div>
                    <span className="font-label-sm text-label-sm text-primary font-bold">
                      On Way
                    </span>
                    <span className="text-[10px] text-primary">In transit</span>
                  </div>
                  <div className="flex flex-col items-center text-center gap-1 opacity-50">
                    <div className="w-7 h-7 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center">
                      <span className="material-symbols-outlined text-[16px]">doorbell</span>
                    </div>
                    <span className="font-label-sm text-label-sm text-on-surface">Delivered</span>
                    <span className="text-[10px] text-on-surface-variant">
                      {activeOrder.etaText}
                    </span>
                  </div>
                </div>

                <div className="p-space-sm rounded-xl bg-surface-container-low flex items-center justify-between">
                  <div className="flex items-center gap-space-sm">
                    <span className="material-symbols-outlined text-primary text-[20px]">
                      shopping_bag
                    </span>
                    <span className="font-label-md text-label-md text-on-surface">
                      Thermal Pack Sealed: {activeOrder.items.length}{' '}
                      {activeOrder.items.length === 1 ? 'Item' : 'Items'}
                    </span>
                  </div>
                  <span className="font-body-sm text-body-sm text-secondary font-bold tnum">
                    OTP: {activeOrder.otp}
                  </span>
                </div>
              </div>
            ) : (
              <div className="p-space-lg flex flex-col gap-space-md">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="font-label-sm text-label-sm text-secondary font-bold">
                      READY FOR INSTANT DISPATCH
                    </span>
                    <span className="font-headline-lg text-headline-lg text-on-surface font-extrabold tnum">
                      {selectedLocation.avgSpeedMins} Mins Avg Delivery
                    </span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-bold tnum">
                    {selectedLocation.evRiders} Riders Online
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  No active orders right now. Add fresh groceries to your basket and place an order
                  to watch live EV rider GPS telemetry here.
                </p>
                <button
                  type="button"
                  onClick={() => setTrackingOpen(false)}
                  className="w-full py-space-xs bg-primary-container hover:bg-primary text-on-primary font-label-md text-label-md rounded-xl transition-colors"
                >
                  Start Shopping
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* LOCATION SELECTOR MODAL */}
      {isLocationModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-on-surface/40 backdrop-blur-sm flex items-center justify-center p-space-md"
          onClick={() => setLocationModalOpen(false)}
        >
          <div
            className="w-full max-w-md bg-surface-container-lowest rounded-2xl shadow-xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-space-md bg-surface-container-low flex items-center justify-between">
              <div className="flex items-center gap-space-xs">
                <span className="material-symbols-outlined text-primary">location_on</span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Select Delivery Location
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLocationModalOpen(false)}
                className="w-8 h-8 rounded-full bg-surface-container hover:bg-surface-container-highest flex items-center justify-center text-on-surface"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>
            <div className="p-space-md flex flex-col gap-space-sm">
              {DELIVERY_LOCATIONS.map((loc) => {
                const isSelected = loc.id === selectedLocation.id;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => {
                      setSelectedLocation(loc);
                      setLocationModalOpen(false);
                      showToast(`📍 Delivering in ${loc.etaMins} mins to ${loc.area}`);
                    }}
                    className={`p-space-md rounded-xl border text-left transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-primary-fixed/20 border-primary'
                        : 'bg-surface-container-low/60 hover:bg-surface-container border-transparent'
                    }`}
                  >
                    <div className="flex flex-col">
                      <span className="font-label-md text-label-md text-on-surface font-bold">
                        {loc.area} • {loc.city}
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        {loc.fullAddress}
                      </span>
                      <span className="font-label-sm text-label-sm text-secondary mt-1">
                        {loc.darkstoreName}
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-on-surface text-surface-container-lowest font-label-sm text-label-sm whitespace-nowrap tnum">
                      ⚡ {loc.etaMins} Mins
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* PRODUCT QUICK VIEW MODAL */}
      {quickViewProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={quickViewProduct.name}
          className="fixed inset-0 z-50 bg-on-surface/50 backdrop-blur-sm flex items-center justify-center p-space-md"
          onClick={() => setQuickViewProduct(null)}
        >
          <div
            className="w-full max-w-2xl bg-surface-container-lowest rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="px-space-lg py-space-sm bg-surface-container-low flex items-center justify-between border-b border-surface-container-highest">
              <div className="flex items-center gap-space-xs">
                {quickViewCategory && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveView('storefront');
                      setSelectedCategory(quickViewCategory.id);
                      setQuickViewProduct(null);
                    }}
                    className="px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm font-bold hover:opacity-80 transition-opacity"
                  >
                    {quickViewCategory.name}
                  </button>
                )}
                <span className="font-label-sm text-label-sm text-secondary font-bold flex items-center gap-1 tnum">
                  <span className="material-symbols-outlined text-[15px]">bolt</span>
                  Delivered in {quickViewProduct.etaMins} mins
                </span>
              </div>
              <button
                type="button"
                onClick={() => setQuickViewProduct(null)}
                aria-label="Close quick view"
                className="w-8 h-8 rounded-full bg-surface-container hover:bg-surface-container-highest flex items-center justify-center text-on-surface"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            {/* Body */}
            <div className="overflow-y-auto p-space-lg flex flex-col gap-space-lg">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-space-lg items-center">
                {/* Product Image */}
                <div className="sm:col-span-5 relative aspect-square rounded-2xl bg-surface-container-low overflow-hidden flex items-center justify-center p-4 border border-[#EBECEF]">
                  {quickViewProduct.discountBadge && (
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-secondary text-on-secondary font-label-sm text-label-sm font-bold z-10">
                      {quickViewProduct.discountBadge}
                    </span>
                  )}
                  {!quickViewProduct.discountBadge && quickViewProduct.tagBadge && (
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-surface-container-highest text-on-surface font-label-sm text-label-sm font-bold z-10">
                      {quickViewProduct.tagBadge}
                    </span>
                  )}
                  <img
                    src={quickViewProduct.image}
                    alt={quickViewProduct.name}
                    className={`w-full h-full rounded-xl ${
                      quickViewProduct.section === 'value' ? 'object-contain' : 'object-cover'
                    }`}
                  />
                </div>

                {/* Product Details */}
                <div className="sm:col-span-7 flex flex-col gap-space-sm">
                  {quickViewProduct.subtitle && (
                    <span className="font-label-sm text-label-sm text-secondary font-bold uppercase tracking-wider">
                      {quickViewProduct.subtitle}
                    </span>
                  )}
                  <h2 className="font-headline-md text-headline-md text-on-surface leading-snug">
                    {quickViewProduct.name}
                  </h2>
                  <span className="font-body-md text-body-md text-on-surface-variant">
                    Pack size: <strong className="text-on-surface">{quickViewProduct.weight}</strong>
                  </span>

                  {/* Price Row */}
                  <div className="flex items-baseline gap-space-sm py-space-xs tnum">
                    <span className="font-headline-lg text-headline-lg text-on-surface font-extrabold">
                      ₹{quickViewProduct.price}
                    </span>
                    {quickViewProduct.mrp > quickViewProduct.price && (
                      <>
                        <span className="font-body-md text-body-md text-on-surface-variant line-through">
                          ₹{quickViewProduct.mrp}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-bold">
                          Save ₹{quickViewProduct.mrp - quickViewProduct.price}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Quick Commerce Assurances */}
                  <div className="grid grid-cols-2 gap-space-xs py-space-xs">
                    <div className="flex items-center gap-1.5 p-space-xs rounded-xl bg-surface-container-low">
                      <span className="material-symbols-outlined text-secondary text-[18px]">
                        verified
                      </span>
                      <span className="font-label-sm text-label-sm text-on-surface">
                        100% Genuine Stock
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 p-space-xs rounded-xl bg-surface-container-low">
                      <span className="material-symbols-outlined text-tertiary text-[18px]">
                        ac_unit
                      </span>
                      <span className="font-label-sm text-label-sm text-on-surface">
                        Thermal Cold-Chain
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 p-space-xs rounded-xl bg-surface-container-low">
                      <span className="material-symbols-outlined text-primary text-[18px]">
                        storefront
                      </span>
                      <span className="font-label-sm text-label-sm text-on-surface truncate">
                        {selectedLocation.darkstoreName}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 p-space-xs rounded-xl bg-surface-container-low">
                      <span className="material-symbols-outlined text-secondary text-[18px]">
                        currency_rupee
                      </span>
                      <span className="font-label-sm text-label-sm text-on-surface">
                        60s Instant Refund
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
                    {quickViewQty === 0 ? (
                      <button
                        type="button"
                        onClick={() => addToCart(quickViewProduct.id)}
                        className="flex-1 py-space-sm px-space-lg rounded-xl bg-primary-container hover:bg-primary text-on-primary-container font-label-lg text-label-lg transition-colors shadow-sm flex items-center justify-center gap-2"
                      >
                        <span className="material-symbols-outlined text-[20px]">
                          add_shopping_cart
                        </span>
                        Add to Basket • ₹{quickViewProduct.price}
                      </button>
                    ) : (
                      <>
                        <div className="flex items-center gap-3 bg-primary text-on-primary rounded-xl px-4 py-2 shadow-sm tnum">
                          <button
                            type="button"
                            onClick={() => decrementFromCart(quickViewProduct.id)}
                            className="w-7 h-7 rounded-lg hover:bg-primary-container font-bold text-lg flex items-center justify-center"
                          >
                            -
                          </button>
                          <span className="font-headline-sm text-headline-sm font-bold min-w-[20px] text-center">
                            {quickViewQty}
                          </span>
                          <button
                            type="button"
                            onClick={() => addToCart(quickViewProduct.id)}
                            className="w-7 h-7 rounded-lg hover:bg-primary-container font-bold text-lg flex items-center justify-center"
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setQuickViewProduct(null);
                            setCartOpen(true);
                          }}
                          className="flex-1 py-space-sm px-space-md rounded-xl bg-inverse-surface text-inverse-on-surface hover:opacity-90 font-label-lg text-label-lg transition-opacity flex items-center justify-center gap-1"
                        >
                          View Basket
                          <span className="material-symbols-outlined text-[18px]">
                            arrow_forward
                          </span>
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Related Items from Same Aisle */}
              {relatedProducts.length > 0 && (
                <div className="pt-space-md border-t border-surface-container">
                  <span className="font-label-sm text-label-sm text-on-surface-variant uppercase font-bold block mb-space-sm">
                    Pair with more from {quickViewCategory?.name}
                  </span>
                  <div className="grid grid-cols-3 gap-space-sm">
                    {relatedProducts.map((rel) => (
                      <button
                        key={rel.id}
                        type="button"
                        onClick={() => setQuickViewProduct(rel)}
                        className="p-space-xs rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors flex items-center gap-space-xs text-left"
                      >
                        <img
                          src={rel.image}
                          alt={rel.name}
                          className="w-10 h-10 rounded-lg object-cover flex-shrink-0 bg-white"
                        />
                        <div className="min-w-0">
                          <p className="font-label-sm text-label-sm text-on-surface truncate">
                            {rel.name}
                          </p>
                          <p className="font-label-sm text-label-sm text-primary font-bold tnum">
                            ₹{rel.price}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SLIDE-OUT CART DRAWER */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 bg-on-surface/40 backdrop-blur-sm transition-opacity"
          onClick={() => setCartOpen(false)}
        />
      )}
      <aside
        aria-label="Grocery Basket"
        className={`fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-surface-container-lowest shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col justify-between ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="p-space-md bg-surface-container-low flex items-center justify-between">
          <div className="flex items-center gap-space-xs">
            <span className="font-headline-sm text-headline-sm text-on-surface">
              My Grocery Basket
            </span>
            <span className="px-2 py-0.5 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm font-bold tnum">
              {totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="w-8 h-8 rounded-full bg-surface-container hover:bg-surface-container-highest flex items-center justify-center text-on-surface"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        {/* Free Delivery Progress */}
        <div className="p-space-sm bg-secondary-fixed/20 px-space-md flex flex-col gap-1">
          <div className="flex items-center justify-between font-label-sm text-label-sm text-on-secondary-fixed tnum">
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">local_shipping</span>
              {hasFlashPlus || remainingForFree === 0 ? (
                <span>
                  <strong>FREE DELIVERY</strong> unlocked!
                </span>
              ) : (
                <span>
                  Add ₹{remainingForFree} more for <strong>FREE DELIVERY</strong>
                </span>
              )}
            </span>
            <span>
              ₹{itemsSubtotal} / ₹{freeThreshold}
            </span>
          </div>
          <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-secondary h-full transition-all duration-300"
              style={{ width: `${hasFlashPlus ? 100 : progressPct}%` }}
            />
          </div>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-space-md flex flex-col gap-space-md">
          {cartLines.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-12 gap-space-sm">
              <div className="w-16 h-16 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant">
                <span className="material-symbols-outlined text-3xl">shopping_bag</span>
              </div>
              <p className="font-headline-sm text-headline-sm text-on-surface">
                Your basket is empty
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant max-w-xs">
                Add fresh mangoes, dairy, or cold brews to get 11-minute delivery!
              </p>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="mt-2 px-space-lg py-space-xs bg-primary-container text-on-primary rounded-xl font-label-md text-label-md"
              >
                Browse Groceries
              </button>
            </div>
          ) : (
            <>
              {cartLines.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between gap-space-sm pb-space-sm border-b border-surface-container"
                >
                  <div className="flex items-center gap-space-sm">
                    <div className="w-12 h-12 rounded-lg bg-surface-container-low p-1 flex-shrink-0 flex items-center justify-center overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover rounded"
                      />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-label-md text-label-md text-on-surface line-clamp-1">
                        {product.name}
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant tnum">
                        {product.weight} • ₹{product.price}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-space-xs bg-surface-container-low rounded-lg p-1 tnum">
                    <button
                      type="button"
                      onClick={() => decrementFromCart(product.id)}
                      className="w-6 h-6 rounded bg-surface-container-lowest text-primary font-bold flex items-center justify-center hover:bg-surface-container"
                    >
                      -
                    </button>
                    <span className="font-label-md text-label-md px-1 min-w-[16px] text-center">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => addToCart(product.id)}
                      className="w-6 h-6 rounded bg-surface-container-lowest text-primary font-bold flex items-center justify-center hover:bg-surface-container"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}

              {/* Promo Code Box */}
              <div className="p-space-sm rounded-xl bg-surface-container-low flex items-center justify-between gap-space-xs">
                <div className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-primary text-[20px]">
                    percent
                  </span>
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Enter Coupon Code"
                    className="bg-transparent font-label-md text-label-md uppercase text-on-surface focus:outline-none w-32"
                  />
                </div>
                {couponCode ? (
                  <button
                    type="button"
                    onClick={removeCoupon}
                    className="px-space-sm py-1 rounded-lg bg-surface-container-highest text-on-surface font-label-sm text-label-sm font-bold"
                  >
                    REMOVE ({couponCode})
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => applyCoupon(couponInput)}
                    className="px-space-md py-1 rounded-lg bg-primary text-on-primary font-label-sm text-label-sm font-bold hover:bg-primary-container transition-colors"
                  >
                    APPLY
                  </button>
                )}
              </div>

              {/* Bill Breakdown */}
              <div className="flex flex-col gap-1.5 pt-space-xs tnum">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase font-bold">
                  Bill Summary
                </span>
                <div className="flex justify-between font-body-sm text-body-sm text-on-surface-variant">
                  <span>Items Total</span>
                  <span>₹{itemsSubtotal}</span>
                </div>
                <div className="flex justify-between font-body-sm text-body-sm text-on-surface-variant">
                  <span>Handling &amp; Packaging</span>
                  <span>₹{handlingFee}</span>
                </div>
                <div className="flex justify-between font-body-sm text-body-sm text-secondary">
                  <span>Delivery Partner Fee ({selectedLocation.etaMins} Mins)</span>
                  <div>
                    {deliveryFee === 0 ? (
                      <>
                        <span className="line-through text-on-surface-variant text-[11px] mr-1">
                          ₹35
                        </span>
                        <span className="font-bold">FREE</span>
                      </>
                    ) : (
                      <span>₹{deliveryFee}</span>
                    )}
                  </div>
                </div>
                {couponDiscount > 0 && (
                  <div className="flex justify-between font-body-sm text-body-sm text-secondary font-semibold">
                    <span>Coupon Discount ({couponCode})</span>
                    <span>-₹{couponDiscount}</span>
                  </div>
                )}
                <div className="flex justify-between font-headline-sm text-headline-sm text-on-surface font-extrabold pt-2 border-t border-surface-container">
                  <span>To Pay</span>
                  <span className="text-primary">₹{grandTotal}</span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Bottom Checkout Button */}
        <div className="p-space-md bg-surface-container-low flex flex-col gap-space-xs shadow-lg border-t border-surface-container-highest">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                Delivering to
              </span>
              <span className="font-label-md text-label-md text-on-surface font-bold truncate max-w-[200px]">
                {selectedLocation.area}
              </span>
            </div>
            <span className="font-label-sm text-label-sm px-2 py-0.5 rounded bg-secondary-fixed text-on-secondary-fixed font-bold tnum">
              ⚡ {selectedLocation.etaMins} Mins
            </span>
          </div>
          <button
            type="button"
            disabled={cartLines.length === 0}
            onClick={() => {
              setCartOpen(false);
              setActiveView('payment');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full py-space-sm bg-primary-container hover:bg-primary disabled:opacity-50 text-on-primary-container font-headline-sm text-headline-sm rounded-xl flex items-center justify-center gap-space-xs transition-colors shadow-md tnum"
          >
            <span>Proceed to Pay</span>
            <span>₹{grandTotal}</span>
            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
          </button>
        </div>
      </aside>

      {/* TOAST NOTIFICATION */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed top-24 right-6 z-50 bg-inverse-surface text-inverse-on-surface px-space-md py-space-sm rounded-xl shadow-xl flex items-center gap-space-sm transition-all duration-300 pointer-events-none ${
          toastMessage ? 'translate-y-0 opacity-100' : '-translate-y-12 opacity-0'
        }`}
      >
        <span className="material-symbols-outlined text-secondary-fixed text-[22px]">
          check_circle
        </span>
        <span className="font-label-md text-label-md">{toastMessage}</span>
      </div>
    </>
  );
};
