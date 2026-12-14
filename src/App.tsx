import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Storefront } from './components/Storefront';
import { Overlays } from './components/Overlays';
import { Footer } from './components/Footer';
import {
  HelpView,
  MembershipView,
  OrdersView,
  ProfileView,
} from './components/SecondaryViews';
import { ConfirmationView, PaymentView } from './components/CheckoutViews';

const AppShell: React.FC = () => {
  const { activeView } = useStore();

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface overflow-x-hidden">
      <Header />
      <main className="w-full max-w-[1240px] mx-auto px-3 sm:px-margin pt-4 sm:pt-6 flex-1">
        {activeView === 'storefront' && <Storefront />}
        {activeView === 'orders' && <OrdersView />}
        {activeView === 'profile' && <ProfileView />}
        {activeView === 'membership' && <MembershipView />}
        {activeView === 'help' && <HelpView />}
        {activeView === 'payment' && <PaymentView />}
        {activeView === 'confirmation' && <ConfirmationView />}
      </main>
      <Footer />
      <Overlays />
    </div>
  );
};

export function App() {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );
}

export default App;
