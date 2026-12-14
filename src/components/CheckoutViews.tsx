import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';

const CheckoutSteps: React.FC<{ step: 2 | 3 }> = ({ step }) => (
  <div className="flex flex-wrap items-center gap-2 sm:gap-space-sm mb-space-md sm:mb-space-lg">
    <div className="flex items-center gap-1.5">
      <span className="w-6 h-6 rounded-full bg-secondary text-on-secondary flex items-center justify-center text-[12px] font-bold flex-shrink-0">
        <span className="material-symbols-outlined text-[15px]">check</span>
      </span>
      <span className="font-label-sm sm:font-label-md text-label-sm sm:text-label-md text-on-surface whitespace-nowrap">
        1. Basket
      </span>
    </div>
    <span className="h-[2px] w-4 sm:w-10 bg-secondary" />
    <div className="flex items-center gap-1.5">
      <span
        className={`w-6 h-6 rounded-full flex items-center justify-center text-[12px] font-bold flex-shrink-0 ${
          step === 3
            ? 'bg-secondary text-on-secondary'
            : 'bg-primary-container text-on-primary'
        }`}
      >
        {step === 3 ? <span className="material-symbols-outlined text-[15px]">check</span> : '2'}
      </span>
      <span
        className={`font-label-sm sm:font-label-md text-label-sm sm:text-label-md whitespace-nowrap ${
          step === 2 ? 'text-primary font-bold' : 'text-on-surface'
        }`}
      >
        2. Payment
      </span>
    </div>
    <span
      className={`h-[2px] w-4 sm:w-10 ${
        step === 3 ? 'bg-secondary' : 'bg-surface-container-highest'
      }`}
    />
    <div className="flex items-center gap-1.5">
      <span
        className={`w-6 h-6 rounded-full flex items-center justify-center text-[12px] font-bold flex-shrink-0 ${
          step === 3
            ? 'bg-secondary text-on-secondary'
            : 'bg-surface-container-high text-on-surface-variant'
        }`}
      >
        {step === 3 ? <span className="material-symbols-outlined text-[15px]">check</span> : '3'}
      </span>
      <span
        className={`font-label-sm sm:font-label-md text-label-sm sm:text-label-md whitespace-nowrap ${
          step === 3 ? 'text-secondary font-bold' : 'text-on-surface-variant'
        }`}
      >
        3. Confirmation
      </span>
    </div>
  </div>
);

export const PaymentView: React.FC = () => {
  const {
    cartLines,
    totalItemsCount,
    itemsSubtotal,
    handlingFee,
    deliveryFee,
    couponCode,
    couponDiscount,
    grandTotal,
    selectedLocation,
    setLocationModalOpen,
    setCartOpen,
    setActiveView,
    applyCoupon,
    removeCoupon,
    placeOrder,
  } = useStore();

  const [paymentCategory, setPaymentCategory] = useState<'upi' | 'card' | 'wallet' | 'cod'>('upi');
  const [selectedUpiApp, setSelectedUpiApp] = useState('Google Pay');
  const [upiId, setUpiId] = useState('rohan.verma@okaxis');
  const [cardCvv, setCardCvv] = useState('');
  const [deliveryNotes, setDeliveryNotes] = useState<string[]>(['Leave at door']);
  const [couponInput, setCouponInput] = useState('FLASHFIRST');
  const [isProcessing, setIsProcessing] = useState(false);

  const walletBalance = 450;

  const toggleNote = (note: string) => {
    setDeliveryNotes((prev) =>
      prev.includes(note) ? prev.filter((n) => n !== note) : [...prev, note]
    );
  };

  const getPaymentLabel = () => {
    if (paymentCategory === 'upi') return `UPI • ${selectedUpiApp}`;
    if (paymentCategory === 'card') return 'HDFC Regalia •••• 4821';
    if (paymentCategory === 'wallet') return 'FlashWallet Balance';
    return 'Pay on Delivery (Cash / UPI QR)';
  };

  const handleConfirmPayment = () => {
    if (cartLines.length === 0 || isProcessing) return;
    if (paymentCategory === 'wallet' && grandTotal > walletBalance) return;

    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      placeOrder(getPaymentLabel(), deliveryNotes.join(', ') || undefined);
    }, 800);
  };

  if (cartLines.length === 0) {
    return (
      <div className="w-full pb-12">
        <CheckoutSteps step={2} />
        <div className="rounded-2xl bg-surface-container-lowest p-space-xl border border-[#EBECEF] shadow-sm text-center flex flex-col items-center gap-space-sm py-14">
          <span className="material-symbols-outlined text-4xl text-on-surface-variant">
            shopping_cart
          </span>
          <h1 className="font-headline-md text-headline-md text-on-surface">
            Your basket is empty
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-sm">
            Add groceries to your basket before proceeding to payment.
          </p>
          <button
            type="button"
            onClick={() => setActiveView('storefront')}
            className="mt-2 px-space-lg py-space-xs bg-primary-container hover:bg-primary text-on-primary rounded-xl font-label-md text-label-md transition-colors"
          >
            Browse Groceries
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full pb-12">
      <div className="flex flex-wrap items-center justify-between gap-space-md mb-space-md">
        <div>
          <span className="font-label-sm text-label-sm text-primary uppercase font-bold tracking-wider">
            Encrypted 256-Bit Checkout
          </span>
          <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
            Select Payment Method
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setActiveView('storefront')}
          className="flex items-center gap-1.5 px-space-md py-space-xs rounded-xl bg-surface-container hover:bg-surface-container-highest text-on-surface font-label-md text-label-md transition-colors"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          Continue Shopping
        </button>
      </div>

      <CheckoutSteps step={2} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
        {/* LEFT: Address + Payment Methods */}
        <div className="lg:col-span-7 flex flex-col gap-space-md">
          {/* Delivery Destination Card */}
          <div className="rounded-2xl bg-surface-container-lowest p-space-lg border border-[#EBECEF] shadow-sm flex flex-col gap-space-md">
            <div className="flex items-start justify-between gap-space-sm">
              <div className="flex items-start gap-space-sm">
                <div className="w-10 h-10 rounded-xl bg-primary-fixed text-primary flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-[22px]">location_on</span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-headline-sm text-headline-sm text-on-surface">
                      {selectedLocation.area}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-bold tnum">
                      ⚡ {selectedLocation.etaMins} Mins
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    {selectedLocation.fullAddress}, {selectedLocation.city} • Dispatched from{' '}
                    {selectedLocation.darkstoreName}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLocationModalOpen(true)}
                className="px-space-sm py-1 rounded-lg bg-surface-container-low hover:bg-surface-container text-primary font-label-md text-label-md"
              >
                Change
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-space-xs pt-space-xs border-t border-surface-container">
              <span className="font-label-sm text-label-sm text-on-surface-variant mr-1">
                Delivery Instructions:
              </span>
              {['Leave at door', 'Avoid ringing bell', 'No plastic bag'].map((note) => {
                const active = deliveryNotes.includes(note);
                return (
                  <button
                    key={note}
                    type="button"
                    onClick={() => toggleNote(note)}
                    className={`px-2.5 py-1 rounded-full font-label-sm text-label-sm transition-colors border ${
                      active
                        ? 'bg-secondary-fixed/40 border-secondary text-on-secondary-fixed font-bold'
                        : 'bg-surface-container-low border-transparent text-on-surface-variant hover:bg-surface-container'
                    }`}
                  >
                    {active ? '✓ ' : '+ '}
                    {note}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Payment Options */}
          <div className="rounded-2xl bg-surface-container-lowest p-space-lg border border-[#EBECEF] shadow-sm flex flex-col gap-space-md">
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Choose how you&apos;d like to pay
            </h2>

            {/* 1. UPI */}
            <div
              onClick={() => setPaymentCategory('upi')}
              className={`rounded-xl p-space-md border transition-all cursor-pointer ${
                paymentCategory === 'upi'
                  ? 'border-primary bg-primary-fixed/10'
                  : 'border-[#EBECEF] hover:bg-surface-container-low/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-space-sm">
                  <div className="w-10 h-10 rounded-xl bg-secondary-fixed/40 text-secondary flex items-center justify-center">
                    <span className="material-symbols-outlined">qr_code_2</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-label-lg text-label-lg text-on-surface font-bold">
                        UPI (Instant 1-Tap)
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-secondary text-on-secondary font-label-sm text-label-sm">
                        RECOMMENDED
                      </span>
                    </div>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Google Pay, PhonePe, Paytm, or any UPI ID
                    </span>
                  </div>
                </div>
                <span
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    paymentCategory === 'upi' ? 'border-primary' : 'border-outline'
                  }`}
                >
                  {paymentCategory === 'upi' && (
                    <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                  )}
                </span>
              </div>

              {paymentCategory === 'upi' && (
                <div className="mt-space-md pt-space-sm border-t border-surface-container flex flex-col gap-space-sm">
                  <div className="grid grid-cols-3 gap-space-xs">
                    {['Google Pay', 'PhonePe', 'Paytm'].map((app) => (
                      <button
                        key={app}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedUpiApp(app);
                        }}
                        className={`py-2 px-3 rounded-xl font-label-md text-label-md border transition-colors ${
                          selectedUpiApp === app
                            ? 'bg-primary text-on-primary border-primary'
                            : 'bg-surface-container-low text-on-surface border-transparent hover:bg-surface-container'
                        }`}
                      >
                        {app}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-space-xs bg-surface-container-low rounded-xl px-space-md py-2 border border-surface-container-highest">
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      UPI ID:
                    </span>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                      className="flex-1 bg-transparent font-body-sm text-body-sm text-on-surface focus:outline-none"
                      placeholder="yourname@okaxis"
                    />
                    <span className="material-symbols-outlined text-secondary text-[18px]">
                      verified
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* 2. Card */}
            <div
              onClick={() => setPaymentCategory('card')}
              className={`rounded-xl p-space-md border transition-all cursor-pointer ${
                paymentCategory === 'card'
                  ? 'border-primary bg-primary-fixed/10'
                  : 'border-[#EBECEF] hover:bg-surface-container-low/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-space-sm">
                  <div className="w-10 h-10 rounded-xl bg-tertiary-fixed text-tertiary flex items-center justify-center">
                    <span className="material-symbols-outlined">credit_card</span>
                  </div>
                  <div>
                    <span className="font-label-lg text-label-lg text-on-surface font-bold block">
                      Credit &amp; Debit Cards
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Saved HDFC Regalia •••• 4821 (Visa)
                    </span>
                  </div>
                </div>
                <span
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    paymentCategory === 'card' ? 'border-primary' : 'border-outline'
                  }`}
                >
                  {paymentCategory === 'card' && (
                    <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                  )}
                </span>
              </div>

              {paymentCategory === 'card' && (
                <div className="mt-space-md pt-space-sm border-t border-surface-container flex items-center justify-between gap-space-sm">
                  <span className="font-body-sm text-body-sm text-on-surface">
                    HDFC Regalia Credit •••• 4821
                  </span>
                  <input
                    type="password"
                    maxLength={3}
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value)}
                    onClick={(e) => e.stopPropagation()}
                    placeholder="CVV"
                    className="w-20 px-3 py-1.5 rounded-lg bg-surface-container-low border border-surface-container-highest text-center font-label-md text-label-md focus:outline-none focus:border-primary"
                  />
                </div>
              )}
            </div>

            {/* 3. FlashWallet */}
            <div
              onClick={() => setPaymentCategory('wallet')}
              className={`rounded-xl p-space-md border transition-all cursor-pointer ${
                paymentCategory === 'wallet'
                  ? 'border-primary bg-primary-fixed/10'
                  : 'border-[#EBECEF] hover:bg-surface-container-low/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-space-sm">
                  <div className="w-10 h-10 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined">account_balance_wallet</span>
                  </div>
                  <div>
                    <span className="font-label-lg text-label-lg text-on-surface font-bold block">
                      FlashWallet Balance
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant tnum">
                      Available: ₹{walletBalance}
                      {grandTotal > walletBalance ? ' (Insufficient for full amount)' : ' • Instant pay'}
                    </span>
                  </div>
                </div>
                <span
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    paymentCategory === 'wallet' ? 'border-primary' : 'border-outline'
                  }`}
                >
                  {paymentCategory === 'wallet' && (
                    <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                  )}
                </span>
              </div>
            </div>

            {/* 4. Cash / UPI on Delivery */}
            <div
              onClick={() => setPaymentCategory('cod')}
              className={`rounded-xl p-space-md border transition-all cursor-pointer ${
                paymentCategory === 'cod'
                  ? 'border-primary bg-primary-fixed/10'
                  : 'border-[#EBECEF] hover:bg-surface-container-low/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-space-sm">
                  <div className="w-10 h-10 rounded-xl bg-surface-container-high text-on-surface flex items-center justify-center">
                    <span className="material-symbols-outlined">payments</span>
                  </div>
                  <div>
                    <span className="font-label-lg text-label-lg text-on-surface font-bold block">
                      Cash or UPI QR on Delivery
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Scan rider QR or pay cash at your doorstep
                    </span>
                  </div>
                </div>
                <span
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    paymentCategory === 'cod' ? 'border-primary' : 'border-outline'
                  }`}
                >
                  {paymentCategory === 'cod' && (
                    <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                  )}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Sticky Order Summary */}
        <div className="lg:col-span-5 rounded-2xl bg-surface-container-lowest p-space-md sm:p-space-lg border border-[#EBECEF] shadow-sm flex flex-col gap-space-md lg:sticky lg:top-36">
          <div className="flex items-center justify-between border-b border-surface-container pb-space-sm">
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Order Summary ({totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'})
            </h2>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="font-label-md text-label-md text-primary hover:underline"
            >
              Edit Basket
            </button>
          </div>

          <div className="max-h-56 overflow-y-auto flex flex-col gap-space-sm pr-1">
            {cartLines.map(({ product, quantity }) => (
              <div key={product.id} className="flex items-center justify-between gap-space-sm">
                <div className="flex items-center gap-space-xs min-w-0">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-10 h-10 rounded-lg object-cover bg-surface-container-low flex-shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-label-md text-label-md text-on-surface truncate">
                      {product.name}
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant tnum">
                      {quantity} × ₹{product.price} ({product.weight})
                    </p>
                  </div>
                </div>
                <span className="font-label-md text-label-md text-on-surface font-bold tnum">
                  ₹{product.price * quantity}
                </span>
              </div>
            ))}
          </div>

          {/* Coupon */}
          <div className="p-space-sm rounded-xl bg-surface-container-low flex items-center justify-between gap-space-xs">
            <div className="flex items-center gap-space-xs">
              <span className="material-symbols-outlined text-primary text-[18px]">percent</span>
              <input
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="Coupon Code"
                className="bg-transparent font-label-md text-label-md uppercase text-on-surface focus:outline-none w-28"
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
          <div className="flex flex-col gap-1.5 pt-space-xs border-t border-surface-container tnum">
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
              <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
            </div>
            {couponDiscount > 0 && (
              <div className="flex justify-between font-body-sm text-body-sm text-secondary font-semibold">
                <span>Coupon Discount ({couponCode})</span>
                <span>-₹{couponDiscount}</span>
              </div>
            )}
            <div className="flex justify-between font-headline-md text-headline-md text-on-surface font-extrabold pt-2 border-t border-surface-container">
              <span>Total Payable</span>
              <span className="text-primary">₹{grandTotal}</span>
            </div>
          </div>

          <button
            type="button"
            disabled={isProcessing || (paymentCategory === 'wallet' && grandTotal > walletBalance)}
            onClick={handleConfirmPayment}
            className="w-full py-space-sm bg-primary-container hover:bg-primary disabled:opacity-50 text-on-primary-container font-headline-sm text-headline-sm rounded-xl flex items-center justify-center gap-space-xs transition-colors shadow-md tnum"
          >
            {isProcessing ? (
              <>
                <span className="material-symbols-outlined animate-spin text-[20px]">
                  progress_activity
                </span>
                <span>Authorizing {getPaymentLabel()}...</span>
              </>
            ) : paymentCategory === 'wallet' && grandTotal > walletBalance ? (
              <span>Insufficient Wallet Balance (₹{walletBalance})</span>
            ) : (
              <>
                <span className="material-symbols-outlined text-[20px]">lock</span>
                <span>
                  {paymentCategory === 'cod'
                    ? `Place COD Order • ₹${grandTotal}`
                    : `Pay ₹${grandTotal} Now`}
                </span>
              </>
            )}
          </button>

          <p className="text-center font-label-sm text-label-sm text-on-surface-variant">
            ⚡ 100% Genuine Guarantee • Instant 60s UPI Refund on any quality issue
          </p>
        </div>
      </div>
    </div>
  );
};

export const ConfirmationView: React.FC = () => {
  const { confirmedOrder, orders, setTrackingOpen, setActiveView, showToast } = useStore();
  const order = confirmedOrder || orders[0] || null;

  if (!order) {
    return (
      <div className="w-full pb-12 text-center py-14">
        <p className="font-headline-md text-headline-md text-on-surface">No recent order found</p>
        <button
          type="button"
          onClick={() => setActiveView('storefront')}
          className="mt-4 px-space-lg py-space-xs bg-primary-container text-on-primary rounded-xl font-label-md text-label-md"
        >
          Back to Storefront
        </button>
      </div>
    );
  }

  return (
    <div className="w-full pb-12">
      <CheckoutSteps step={3} />

      {/* Confirmation Hero Banner */}
      <div className="rounded-2xl bg-gradient-to-br from-secondary to-[#008A39] text-on-secondary p-space-md sm:p-space-xl shadow-md mb-space-lg flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-space-md sm:gap-space-lg">
        <div className="flex items-start gap-space-sm sm:gap-space-md">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center flex-shrink-0 shadow-sm">
            <span className="material-symbols-outlined text-[28px] sm:text-[34px]">
              check_circle
            </span>
          </div>
          <div className="flex flex-col gap-1 min-w-0">
            <span className="font-label-sm text-label-sm text-secondary-fixed uppercase font-extrabold tracking-widest">
              Order Confirmed • Packing Started
            </span>
            <h1 className="text-[22px] leading-[28px] sm:text-headline-lg font-extrabold text-white">
              Order #{order.id} is on the way!
            </h1>
            <p className="font-body-sm sm:font-body-md text-body-sm sm:text-body-md text-white/90">
              Dispatched from <strong>{order.darkstoreName}</strong> to{' '}
              <strong>{order.address}</strong> • Paid via <strong>{order.paymentMethod}</strong>
            </p>
          </div>
        </div>

        <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-space-sm sm:p-space-md grid grid-cols-2 gap-space-md sm:gap-space-lg flex-shrink-0">
          <div>
            <span className="font-label-sm text-label-sm text-secondary-fixed block">
              ESTIMATED ARRIVAL
            </span>
            <span className="text-[18px] sm:text-headline-lg text-white font-extrabold tnum">
              {order.etaText}
            </span>
          </div>
          <div className="text-right border-l border-white/20 pl-space-md">
            <span className="font-label-sm text-label-sm text-secondary-fixed block">
              DELIVERY OTP
            </span>
            <span className="text-[18px] sm:text-headline-md text-white font-mono font-bold tracking-widest tnum">
              {order.otp}
            </span>
          </div>
        </div>
      </div>

      {/* Dispatch Stages & Receipt Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md sm:gap-space-lg">
        {/* Live Dispatch Progress */}
        <div className="lg:col-span-7 rounded-2xl bg-surface-container-lowest p-space-md sm:p-space-lg border border-[#EBECEF] shadow-sm flex flex-col gap-space-md">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Live Darkstore &amp; EV Rider Status
            </h2>
            <button
              type="button"
              onClick={() => setTrackingOpen(true)}
              className="px-space-md py-1.5 rounded-xl bg-primary-container hover:bg-primary text-on-primary font-label-md text-label-md transition-colors flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[18px]">my_location</span>
              Open Live GPS Map
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-space-xs sm:gap-space-sm py-space-xs">
            {[
              {
                icon: 'receipt_long',
                title: 'Order Placed',
                sub: 'Payment verified',
                done: true,
              },
              {
                icon: 'qr_code_scanner',
                title: '90s Picking',
                sub: 'Thermal bag sealed',
                done: true,
              },
              {
                icon: 'moped',
                title: 'EV Dispatched',
                sub: `${order.riderName} (${order.riderVehicle})`,
                active: true,
              },
              {
                icon: 'doorbell',
                title: 'Doorstep Arrival',
                sub: `Share OTP ${order.otp}`,
                pending: true,
              },
            ].map((stage) => (
              <div
                key={stage.title}
                className={`p-space-sm rounded-xl border flex flex-col gap-1 ${
                  stage.active
                    ? 'bg-primary-fixed/20 border-primary'
                    : stage.done
                    ? 'bg-secondary-fixed/20 border-secondary/30'
                    : 'bg-surface-container-low border-transparent opacity-60'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-[22px] ${
                    stage.active
                      ? 'text-primary animate-pulse'
                      : stage.done
                      ? 'text-secondary'
                      : 'text-on-surface-variant'
                  }`}
                >
                  {stage.icon}
                </span>
                <span className="font-label-md text-label-md text-on-surface font-bold">
                  {stage.title}
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  {stage.sub}
                </span>
              </div>
            ))}
          </div>

          {order.instructions && (
            <div className="p-space-sm rounded-xl bg-surface-container-low flex items-center gap-space-xs font-body-sm text-body-sm text-on-surface">
              <span className="material-symbols-outlined text-secondary text-[18px]">notes</span>
              <span>
                <strong>Rider Note:</strong> {order.instructions}
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-xs sm:gap-space-sm pt-space-xs">
            <button
              type="button"
              onClick={() => setActiveView('storefront')}
              className="px-space-md py-2.5 rounded-xl bg-primary-container hover:bg-primary text-on-primary font-label-md text-label-md transition-colors text-center"
            >
              Continue Shopping
            </button>
            <button
              type="button"
              onClick={() => setActiveView('orders')}
              className="px-space-md py-2.5 rounded-xl bg-surface-container hover:bg-surface-container-highest text-on-surface font-label-md text-label-md transition-colors text-center"
            >
              View All Orders
            </button>
            <button
              type="button"
              onClick={() => showToast(`📄 Invoice #${order.id} downloaded`)}
              className="px-space-md py-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface font-label-md text-label-md transition-colors flex items-center justify-center gap-1"
            >
              <span className="material-symbols-outlined text-[18px]">download</span>
              Invoice PDF
            </button>
          </div>
        </div>

        {/* Receipt Summary */}
        <div className="lg:col-span-5 rounded-2xl bg-surface-container-lowest p-space-md sm:p-space-lg border border-[#EBECEF] shadow-sm flex flex-col gap-space-md">
          <div className="flex items-center justify-between border-b border-surface-container pb-space-sm">
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Order Receipt • #{order.id}
            </h2>
            <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-bold">
              PAID
            </span>
          </div>

          <div className="flex flex-col gap-space-xs">
            {order.items.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start justify-between gap-2 font-body-sm text-body-sm py-1.5 border-b border-surface-container/60 tnum"
              >
                <div className="min-w-0">
                  <span className="font-bold text-primary mr-1.5">{item.quantity}x</span>
                  <span className="text-on-surface font-medium">{item.name}</span>
                  <span className="text-on-surface-variant ml-1">({item.weight})</span>
                </div>
                <span className="font-bold text-on-surface flex-shrink-0">
                  ₹{item.price * item.quantity}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-1 pt-space-xs text-body-sm text-on-surface-variant tnum">
            <div className="flex justify-between">
              <span>Items Subtotal</span>
              <span>₹{order.subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Handling &amp; Packaging</span>
              <span>₹{order.handlingFee}</span>
            </div>
            <div className="flex justify-between text-secondary">
              <span>Delivery Fee</span>
              <span>{order.deliveryFee === 0 ? 'FREE' : `₹${order.deliveryFee}`}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-secondary font-semibold">
                <span>Coupon Discount</span>
                <span>-₹{order.discount}</span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-space-sm border-t border-surface-container font-headline-md text-headline-md text-on-surface font-extrabold tnum">
            <span>Total Paid</span>
            <span className="text-secondary">₹{order.total}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
