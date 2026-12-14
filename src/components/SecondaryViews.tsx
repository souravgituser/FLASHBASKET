import React from 'react';
import { useStore } from '../context/StoreContext';
import { PROFILE_AVATAR, PRODUCTS } from '../data/catalog';

const BackBar: React.FC<{ title: string; eyebrow: string }> = ({ title, eyebrow }) => {
  const { setActiveView } = useStore();
  return (
    <div className="flex flex-wrap items-center justify-between gap-space-md mb-space-lg">
      <div>
        <span className="font-label-sm text-label-sm text-primary uppercase font-bold tracking-wider">
          {eyebrow}
        </span>
        <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
          {title}
        </h1>
      </div>
      <button
        type="button"
        onClick={() => setActiveView('storefront')}
        className="flex items-center gap-1.5 px-space-md py-space-xs rounded-xl bg-surface-container hover:bg-surface-container-highest text-on-surface font-label-md text-label-md transition-colors"
      >
        <span className="material-symbols-outlined text-[18px]">arrow_back</span>
        Back to Storefront
      </button>
    </div>
  );
};

export const OrdersView: React.FC = () => {
  const { orders, setTrackingOpen, addToCart, setCartOpen, setActiveView, showToast } = useStore();

  const handleReorder = (items: { name: string }[]) => {
    let added = 0;
    items.forEach((it) => {
      const match = PRODUCTS.find((p) => p.name === it.name);
      if (match) {
        addToCart(match.id);
        added++;
      }
    });
    if (added > 0) {
      setCartOpen(true);
      showToast(`⚡ Re-added ${added} items to your basket!`);
    }
  };

  return (
    <div className="w-full pb-12">
      <BackBar eyebrow="Order Timeline" title="Your FlashBasket Orders" />

      <div className="flex flex-col gap-space-md">
        {orders.length === 0 && (
          <div className="rounded-2xl bg-surface-container-lowest p-space-xl shadow-sm border border-[#EBECEF] flex flex-col items-center text-center gap-space-sm py-14">
            <div className="w-16 h-16 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant">
              <span className="material-symbols-outlined text-3xl">receipt_long</span>
            </div>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              No orders placed yet
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-sm">
              Add groceries to your basket and check out to track live 11-minute darkstore delivery
              here.
            </p>
            <button
              type="button"
              onClick={() => setActiveView('storefront')}
              className="mt-2 px-space-lg py-space-xs bg-primary-container hover:bg-primary text-on-primary rounded-xl font-label-md text-label-md transition-colors"
            >
              Start Shopping
            </button>
          </div>
        )}
        {orders.map((order) => {
          const isLive = order.status === 'On Way';
          return (
            <div
              key={order.id}
              className={`rounded-2xl bg-surface-container-lowest p-space-lg shadow-sm border ${
                isLive ? 'border-primary/40 ring-1 ring-primary/15' : 'border-[#EBECEF]'
              } flex flex-col gap-space-md`}
            >
              <div className="flex flex-wrap items-center justify-between gap-space-sm border-b border-surface-container pb-space-sm">
                <div className="flex items-center gap-space-sm">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      isLive
                        ? 'bg-primary-fixed text-primary'
                        : 'bg-secondary-fixed/40 text-secondary'
                    }`}
                  >
                    <span className="material-symbols-outlined">
                      {isLive ? 'moped' : 'check_circle'}
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
                        Order #{order.id}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full font-label-sm text-label-sm font-bold ${
                          isLive
                            ? 'bg-primary-container text-on-primary'
                            : 'bg-secondary-fixed text-on-secondary-fixed'
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      {order.placedAt} • {order.address}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-space-md">
                  <div className="text-right tnum">
                    <span className="font-label-sm text-label-sm text-on-surface-variant block">
                      Total Paid
                    </span>
                    <span className="font-headline-sm text-headline-sm text-on-surface font-extrabold">
                      ₹{order.total}
                    </span>
                  </div>
                  {isLive ? (
                    <button
                      type="button"
                      onClick={() => setTrackingOpen(true)}
                      className="px-space-md py-space-xs rounded-xl bg-primary-container hover:bg-primary text-on-primary font-label-md text-label-md transition-colors flex items-center gap-1"
                    >
                      <span className="material-symbols-outlined text-[18px]">my_location</span>
                      Track Live
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleReorder(order.items)}
                      className="px-space-md py-space-xs rounded-xl bg-surface-container-low hover:bg-primary hover:text-on-primary text-primary font-label-md text-label-md transition-colors"
                    >
                      Reorder Basket
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-space-sm">
                {order.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="px-space-sm py-1.5 rounded-lg bg-surface-container-low font-body-sm text-body-sm text-on-surface flex items-center gap-2 tnum"
                  >
                    <span className="font-bold text-primary">{item.quantity}x</span>
                    <span>{item.name}</span>
                    <span className="text-on-surface-variant">({item.weight})</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const MembershipView: React.FC = () => {
  const { hasFlashPlus, activateFlashPlus, setActiveView } = useStore();

  return (
    <div className="w-full pb-12">
      <BackBar eyebrow="VIP Fast Lane" title="FLASH+ Club Membership" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
        <div className="lg:col-span-7 rounded-2xl bg-gradient-to-br from-tertiary to-[#232599] text-on-tertiary p-space-xl flex flex-col justify-between gap-space-lg shadow-sm">
          <div className="flex flex-col gap-space-sm">
            <span className="px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-black tracking-widest uppercase self-start">
              {hasFlashPlus ? 'ACTIVE MEMBER' : '30-DAY FREE TRIAL'}
            </span>
            <h2 className="font-headline-xl text-headline-xl text-on-tertiary leading-tight">
              Zero Delivery Fee.
              <br />
              Priority EV Dispatch.
            </h2>
            <p className="font-body-lg text-body-lg text-on-tertiary/90">
              Save an average of ₹2,400/month with unlimited free deliveries on baskets over ₹99,
              zero rain/late-night surge, and 5% cashback in FlashCoins.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-space-md">
            <button
              type="button"
              onClick={activateFlashPlus}
              className="px-space-xl py-space-sm bg-surface-container-lowest text-tertiary hover:bg-surface-container font-label-lg text-label-lg rounded-xl shadow-sm transition-colors"
            >
              {hasFlashPlus ? 'FLASH+ Pass Active ✓' : 'Activate Free 30-Day Trial'}
            </button>
            <button
              type="button"
              onClick={() => setActiveView('storefront')}
              className="px-space-lg py-space-sm bg-white/10 hover:bg-white/20 text-white font-label-lg text-label-lg rounded-xl transition-colors"
            >
              Start Shopping
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-surface-container-lowest p-space-xl border border-[#EBECEF] shadow-sm flex flex-col gap-space-md">
          <h3 className="font-headline-md text-headline-md text-on-surface">Member Perks</h3>
          {[
            {
              icon: 'local_shipping',
              title: '₹0 Delivery Partner Fee',
              desc: 'Applies automatically to all carts above ₹99 across every city.',
            },
            {
              icon: 'thunderstorm',
              title: 'Zero Surge Protection',
              desc: 'Never pay extra during monsoon downpours or 2 AM midnight cravings.',
            },
            {
              icon: 'savings',
              title: '5% FlashCoins Cashback',
              desc: 'Instant credit on fresh fruits, vegetables, and artisanal dairy.',
            },
            {
              icon: 'bolt',
              title: 'VIP Darkstore Picking',
              desc: 'Your basket jumps straight to the front of the 90-sec picking queue.',
            },
          ].map((perk) => (
            <div key={perk.title} className="flex items-start gap-space-sm">
              <div className="w-10 h-10 rounded-xl bg-tertiary-fixed text-tertiary flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-[20px]">{perk.icon}</span>
              </div>
              <div>
                <h4 className="font-label-lg text-label-lg text-on-surface">{perk.title}</h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant">{perk.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const ProfileView: React.FC = () => {
  const { selectedLocation, setLocationModalOpen, hasFlashPlus, setActiveView, showToast } =
    useStore();

  return (
    <div className="w-full pb-12">
      <BackBar eyebrow="Account Settings" title="Rohan Verma" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
        <div className="rounded-2xl bg-surface-container-lowest p-space-lg border border-[#EBECEF] shadow-sm flex flex-col gap-space-md">
          <div className="flex items-center gap-space-md">
            <img
              src={PROFILE_AVATAR}
              alt="Rohan Verma"
              className="w-16 h-16 rounded-full object-cover shadow-sm"
            />
            <div>
              <h3 className="font-headline-md text-headline-md text-on-surface">Rohan Verma</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">+91 98450 •••• 12</p>
              <span
                className={`inline-block mt-1 px-2 py-0.5 rounded-full font-label-sm text-label-sm font-bold ${
                  hasFlashPlus
                    ? 'bg-secondary-fixed text-on-secondary-fixed'
                    : 'bg-tertiary-fixed text-on-tertiary-fixed'
                }`}
              >
                {hasFlashPlus ? 'FLASH+ VIP MEMBER' : 'STANDARD ACCOUNT'}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setActiveView('membership')}
            className="w-full py-2.5 rounded-xl bg-tertiary text-on-tertiary font-label-md text-label-md hover:bg-tertiary-container transition-colors"
          >
            {hasFlashPlus ? 'Manage FLASH+ Pass' : 'Upgrade to FLASH+ Free'}
          </button>
        </div>

        <div className="rounded-2xl bg-surface-container-lowest p-space-lg border border-[#EBECEF] shadow-sm flex flex-col justify-between gap-space-md">
          <div>
            <span className="font-label-sm text-label-sm text-primary uppercase font-bold">
              Active Delivery Address
            </span>
            <h4 className="font-headline-sm text-headline-sm text-on-surface mt-1">
              {selectedLocation.area}
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
              {selectedLocation.fullAddress}, {selectedLocation.city}
            </p>
            <p className="font-label-sm text-label-sm text-secondary mt-2">
              Served by {selectedLocation.darkstoreName} ({selectedLocation.etaMins} mins)
            </p>
          </div>
          <button
            type="button"
            onClick={() => setLocationModalOpen(true)}
            className="w-full py-2 rounded-xl bg-surface-container hover:bg-surface-container-highest text-on-surface font-label-md text-label-md transition-colors"
          >
            Switch Delivery Zone
          </button>
        </div>

        <div className="rounded-2xl bg-surface-container-lowest p-space-lg border border-[#EBECEF] shadow-sm flex flex-col justify-between gap-space-md">
          <div>
            <span className="font-label-sm text-label-sm text-secondary uppercase font-bold">
              One-Tap Payments
            </span>
            <h4 className="font-headline-sm text-headline-sm text-on-surface mt-1">
              UPI AutoPay &amp; FlashWallet
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
              rohan.verma@okaxis • Verified for 60s instant refunds
            </p>
            <p className="font-headline-md text-headline-md text-primary mt-2 tnum">
              Wallet Balance: ₹450
            </p>
          </div>
          <button
            type="button"
            onClick={() => showToast('₹250 added to FlashWallet via UPI')}
            className="w-full py-2 rounded-xl bg-surface-container-low hover:bg-primary hover:text-on-primary text-primary font-label-md text-label-md transition-colors"
          >
            + Top Up Wallet
          </button>
        </div>
      </div>
    </div>
  );
};

export const HelpView: React.FC = () => {
  const { showToast } = useStore();
  return (
    <div className="w-full pb-12">
      <BackBar eyebrow="24x7 Support" title="Help, FAQs & Instant Refunds" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
        {[
          {
            q: 'How do 60-second instant refunds work?',
            a: 'If any produce item arrives bruised or incorrect, tap Report Quality Issue on your order. Our system issues an automatic UPI credit in under 60 seconds—no return pickup required.',
          },
          {
            q: 'How does FlashBasket deliver in 10–12 minutes?',
            a: 'We operate temperature-controlled hyperlocal dark stores every 1.8 km, paired with 90-second bin picking and dedicated electric two-wheeler fleets.',
          },
          {
            q: 'Are there surge fees during rain or late night?',
            a: 'FLASH+ members pay zero surge fees 24/7, even during heavy rain or 2 AM party orders.',
          },
          {
            q: 'How is the cold chain maintained?',
            a: 'Dairy, Greek yogurt, and gelatos travel in insulated multi-compartment thermal panniers kept below 4°C until doorstep handoff.',
          },
        ].map((faq) => (
          <div
            key={faq.q}
            className="rounded-2xl bg-surface-container-lowest p-space-lg border border-[#EBECEF] shadow-sm"
          >
            <h3 className="font-headline-sm text-headline-sm text-on-surface">{faq.q}</h3>
            <p className="font-body-md text-body-md text-on-surface-variant mt-2">{faq.a}</p>
          </div>
        ))}
      </div>

      <div className="mt-space-lg rounded-2xl bg-surface-container-low p-space-lg flex flex-wrap items-center justify-between gap-space-md">
        <div>
          <h3 className="font-headline-sm text-headline-sm text-on-surface">
            Need live assistance with an order?
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Average response time is 18 seconds via Priority Support Chat.
          </p>
        </div>
        <button
          type="button"
          onClick={() => showToast('💬 Connected to FlashSupport Desk — Agent Maya is online')}
          className="px-space-lg py-space-xs bg-primary-container hover:bg-primary text-on-primary rounded-xl font-label-md text-label-md transition-colors"
        >
          Start Live Chat
        </button>
      </div>
    </div>
  );
};
