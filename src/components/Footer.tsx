import React from 'react';
import { BrandLogoMark } from './Header';
import { useStore } from '../context/StoreContext';
import { DELIVERY_LOCATIONS } from '../data/catalog';

export const Footer: React.FC = () => {
  const { setActiveView, setSelectedLocation, showToast } = useStore();

  return (
    <footer className="w-full bg-surface-container-lowest border-t border-surface-container-highest mt-margin-lg">
      <div className="w-full max-w-[1240px] mx-auto px-margin py-margin-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-space-xl pb-margin-lg border-b border-surface-container-highest">
          {/* Brand summary */}
          <div className="lg:col-span-2 flex flex-col gap-space-sm">
            <div className="flex items-center gap-space-sm">
              <BrandLogoMark className="h-8 w-8" />
              <span className="font-headline-sm text-headline-sm text-primary uppercase font-extrabold">
                FLASHBASKET
              </span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-[340px]">
              Ultra-fast groceries, pantry essentials, fresh produce and cold beverages delivered in
              under 12 minutes straight to your doorstep.
            </p>
            <div className="flex items-center gap-space-sm pt-space-xs">
              <div className="flex items-center gap-space-xs px-space-sm py-space-xs bg-surface-container-low rounded-lg border border-surface-container-highest">
                <span className="material-symbols-outlined text-secondary text-[20px]">verified</span>
                <span className="font-label-sm text-label-sm text-on-surface">100% Genuine</span>
              </div>
              <div className="flex items-center gap-space-xs px-space-sm py-space-xs bg-surface-container-low rounded-lg border border-surface-container-highest">
                <span className="material-symbols-outlined text-tertiary text-[20px]">ac_unit</span>
                <span className="font-label-sm text-label-sm text-on-surface">
                  Chilled Cold Chain
                </span>
              </div>
            </div>
          </div>

          {/* Operating Cities */}
          <div className="flex flex-col gap-space-sm">
            <span className="font-label-lg text-label-lg text-on-surface">Operating Cities</span>
            <ul className="flex flex-col gap-space-xs font-body-sm text-body-sm text-on-surface-variant">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedLocation(DELIVERY_LOCATIONS[0]);
                    showToast('Switched to Bengaluru Central & East');
                  }}
                  className="hover:text-primary transition-colors text-left"
                >
                  Bengaluru Central &amp; East
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedLocation(DELIVERY_LOCATIONS[2]);
                    showToast('Switched to Mumbai Suburban');
                  }}
                  className="hover:text-primary transition-colors text-left"
                >
                  Mumbai Suburban
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedLocation(DELIVERY_LOCATIONS[3]);
                    showToast('Switched to Delhi NCR');
                  }}
                  className="hover:text-primary transition-colors text-left"
                >
                  Delhi NCR (Gurugram &amp; Noida)
                </button>
              </li>
              <li>Hyderabad Cyberabad</li>
              <li>Pune East</li>
            </ul>
          </div>

          {/* Customer Support */}
          <div className="flex flex-col gap-space-sm">
            <span className="font-label-lg text-label-lg text-on-surface">Customer Support</span>
            <ul className="flex flex-col gap-space-xs font-body-sm text-body-sm text-on-surface-variant">
              <li>
                <button
                  type="button"
                  onClick={() => setActiveView('help')}
                  className="hover:text-on-surface transition-colors"
                >
                  Help &amp; FAQs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveView('orders')}
                  className="hover:text-on-surface transition-colors"
                >
                  Delivery Queries
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveView('help')}
                  className="hover:text-on-surface transition-colors"
                >
                  Returns &amp; Refunds
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveView('membership')}
                  className="hover:text-on-surface transition-colors"
                >
                  FLASH+ Membership
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => showToast('Partner onboarding portal opens at partners.flashbasket.in')}
                  className="hover:text-on-surface transition-colors"
                >
                  Partner with Us
                </button>
              </li>
            </ul>
          </div>

          {/* App Download */}
          <div className="flex flex-col gap-space-sm">
            <span className="font-label-lg text-label-lg text-on-surface">Experience Flash App</span>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Get faster checkout &amp; live GPS order tracking on our mobile apps.
            </p>
            <div className="flex flex-col gap-space-xs pt-space-xs">
              <button
                type="button"
                onClick={() => showToast('📱 Opening FLASHBASKET on Apple App Store...')}
                className="flex items-center gap-space-sm px-space-md py-space-xs bg-surface-container-low hover:bg-surface-container rounded-xl border border-surface-container-highest transition-colors text-left"
              >
                <span className="material-symbols-outlined text-[24px] text-on-surface">
                  shopping_bag
                </span>
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm text-on-surface-variant leading-none">
                    Download on
                  </span>
                  <span className="font-label-md text-label-md text-on-surface leading-tight">
                    App Store
                  </span>
                </div>
              </button>
              <button
                type="button"
                onClick={() => showToast('🤖 Opening FLASHBASKET on Google Play...')}
                className="flex items-center gap-space-sm px-space-md py-space-xs bg-surface-container-low hover:bg-surface-container rounded-xl border border-surface-container-highest transition-colors text-left"
              >
                <span className="material-symbols-outlined text-[24px] text-on-surface">
                  play_arrow
                </span>
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm text-on-surface-variant leading-none">
                    Get it on
                  </span>
                  <span className="font-label-md text-label-md text-on-surface leading-tight">
                    Google Play
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-margin flex flex-col md:flex-row items-center justify-between gap-space-md font-body-sm text-body-sm text-on-surface-variant">
          <p>© 2025 FLASHBASKET Commerce Technologies Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-space-md">
            <button
              type="button"
              onClick={() => setActiveView('help')}
              className="hover:text-on-surface transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setActiveView('help')}
              className="hover:text-on-surface transition-colors"
            >
              Terms of Service
            </button>
            <button
              type="button"
              onClick={() => setActiveView('help')}
              className="hover:text-on-surface transition-colors"
            >
              Responsible Disclosure
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
