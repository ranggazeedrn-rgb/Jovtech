import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { PCBuilder } from './components/PCBuilder';
import { Catalog } from './components/Catalog';
import { SoftwareVaultSection } from './components/SoftwareVault';
import { UserVaultView } from './components/UserVaultModal';
import { AdminDashboard } from './components/AdminDashboard';
import { OrderTracking } from './components/OrderTracking';
import { CartDrawer } from './components/CartDrawer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ToastContainer } from './components/ToastContainer';
import { Footer } from './components/Footer';

const AppContent: React.FC = () => {
  const { activeView } = useApp();

  return (
    <div className="min-h-screen bg-[#080808] text-white flex flex-col justify-between selection:bg-[#A6FE00] selection:text-black">
      <Navbar />

      <main className="flex-1">
        {activeView === 'home' && <LandingPage />}
        {activeView === 'builder' && <PCBuilder />}
        {activeView === 'catalog' && <Catalog />}
        {activeView === 'software' && <SoftwareVaultSection />}
        {activeView === 'vault' && <UserVaultView />}
        {activeView === 'tracking' && <OrderTracking />}
        {activeView === 'admin' && <AdminDashboard />}
      </main>

      <CartDrawer />
      <ProductDetailModal />
      <ToastContainer />
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
