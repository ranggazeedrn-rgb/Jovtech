import React from 'react';
import { useApp, ViewType } from '../context/AppContext';
import {
  Cpu,
  ShoppingBag,
  KeyRound,
  ShieldCheck,
  Search,
  SlidersHorizontal,
  UserCheck,
  Terminal,
  Grid,
  Zap,
  PackageSearch
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    role,
    setRole,
    activeView,
    setActiveView,
    cart,
    setIsCartOpen,
    customBuild,
    globalSearch,
    setGlobalSearch
  } = useApp();

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalCartPrice = cart.reduce((sum, item) => sum + item.product.harga * item.quantity, 0);

  const selectedBuildCount = Object.values(customBuild).filter(Boolean).length;

  return (
    <header className="sticky top-0 z-40 bg-[#080808]/90 backdrop-blur-md border-b border-[#222222]">
      {/* Top System Status Bar */}
      <div className="bg-[#121212] border-b border-[#222222]/80 text-[11px] font-code text-[#A0A0A0] py-1 px-4 sm:px-8 flex flex-wrap justify-between items-center gap-2">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-[#A6FE00]">
            <span className="w-2 h-2 rounded-full bg-[#A6FE00] animate-pulse"></span>
            SYS_ONLINE :: INSTANT_VAULT_ACTIVE
          </span>
          <span className="hidden md:inline text-gray-600">|</span>
          <span className="hidden md:inline">FREE PACKING KAYU DISKON 50%</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-gray-400 flex items-center gap-1">
            <Zap className="w-3 h-3 text-[#FF0D25]" />
            DISPATCH_TIME: &lt; 10s (SOFTWARE)
          </span>

          {/* Quick Role Switcher */}
          <button
            onClick={() => {
              const newRole = role === 'customer' ? 'admin' : 'customer';
              setRole(newRole);
              if (newRole === 'admin') setActiveView('admin');
              else if (activeView === 'admin') setActiveView('home');
            }}
            className={`px-2.5 py-0.5 rounded-full font-semibold border transition-all flex items-center gap-1.5 ${
              role === 'admin'
                ? 'bg-[#FF0D25]/20 border-[#FF0D25] text-[#FF0D25]'
                : 'bg-[#222222] border-gray-700 text-gray-300 hover:text-white'
            }`}
          >
            {role === 'admin' ? (
              <>
                <Terminal className="w-3 h-3" />
                ADMIN MODE
              </>
            ) : (
              <>
                <UserCheck className="w-3 h-3" />
                CUSTOMER
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-6">
          <button
            onClick={() => setActiveView('home')}
            className="flex items-center gap-2.5 text-left group"
          >
            <div className="w-10 h-10 rounded-xl bg-[#121212] border border-[#222222] group-hover:border-[#A6FE00] transition-colors flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-blueprint opacity-20"></div>
              <Cpu className="w-6 h-6 text-[#A6FE00] group-hover:scale-110 transition-transform" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-syne font-extrabold text-2xl tracking-wider text-white">
                  JOV<span className="text-[#A6FE00]">TECH</span>
                </span>
                <span className="text-[10px] font-code px-1.5 py-0.5 rounded bg-[#222222] text-[#A6FE00] border border-[#222222]">
                  v2.4
                </span>
              </div>
              <p className="text-[10px] font-code text-[#A0A0A0] tracking-tight">HARDWARE &amp; DIGITAL VAULT</p>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 font-display text-sm font-medium ml-4">
            <button
              onClick={() => setActiveView('home')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                activeView === 'home'
                  ? 'text-[#A6FE00] bg-[#121212] border border-[#222222]'
                  : 'text-gray-300 hover:text-white hover:bg-[#121212]/50'
              }`}
            >
              Beranda
            </button>

            <button
              onClick={() => setActiveView('builder')}
              className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                activeView === 'builder'
                  ? 'text-[#A6FE00] bg-[#121212] border border-[#A6FE00]/40'
                  : 'text-gray-300 hover:text-white hover:bg-[#121212]/50'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4 text-[#A6FE00]" />
              PC Builder
              {selectedBuildCount > 0 && (
                <span className="ml-1 px-1.5 py-0.2 text-[10px] rounded-full bg-[#A6FE00] text-black font-bold">
                  {selectedBuildCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveView('catalog')}
              className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                activeView === 'catalog'
                  ? 'text-[#A6FE00] bg-[#121212] border border-[#222222]'
                  : 'text-gray-300 hover:text-white hover:bg-[#121212]/50'
              }`}
            >
              <Grid className="w-4 h-4 text-[#A0A0A0]" />
              Katalog Hardware
            </button>

            <button
              onClick={() => setActiveView('software')}
              className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                activeView === 'software'
                  ? 'text-[#FF0D25] bg-[#121212] border border-[#FF0D25]/40'
                  : 'text-gray-300 hover:text-white hover:bg-[#121212]/50'
              }`}
            >
              <KeyRound className="w-4 h-4 text-[#FF0D25]" />
              Lisensi Digital
            </button>

            <button
              onClick={() => setActiveView('vault')}
              className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                activeView === 'vault'
                  ? 'text-cyan-400 bg-[#121212] border border-cyan-500/40'
                  : 'text-gray-300 hover:text-white hover:bg-[#121212]/50'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              Vault &amp; Pesanan
            </button>

            <button
              onClick={() => setActiveView('tracking')}
              className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                activeView === 'tracking'
                  ? 'text-[#A6FE00] bg-[#121212] border border-[#A6FE00]/50 glow-lime'
                  : 'text-gray-300 hover:text-white hover:bg-[#121212]/50'
              }`}
            >
              <PackageSearch className="w-4 h-4 text-[#A6FE00]" />
              Lacak Pesanan
            </button>

            {role === 'admin' && (
              <button
                onClick={() => setActiveView('admin')}
                className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                  activeView === 'admin'
                    ? 'text-[#FF0D25] bg-[#FF0D25]/10 border border-[#FF0D25]'
                    : 'text-[#FF0D25] hover:bg-[#FF0D25]/10'
                }`}
              >
                <Terminal className="w-4 h-4" />
                Admin Panel
              </button>
            )}
          </nav>
        </div>

        {/* Right Section: Search & Cart */}
        <div className="flex items-center gap-3">
          {/* Quick Search */}
          <div className="relative hidden md:block w-48 lg:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Cari GPU, CPU, License..."
              value={globalSearch}
              onChange={(e) => {
                setGlobalSearch(e.target.value);
                if (activeView !== 'catalog' && activeView !== 'software') {
                  setActiveView('catalog');
                }
              }}
              className="w-full bg-[#121212] border border-[#222222] focus:border-[#A6FE00] rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-gray-500 focus:outline-none transition-colors font-code"
            />
          </div>

          {/* Cart Button */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-2 bg-[#121212] hover:bg-[#181818] border border-[#222222] hover:border-[#A6FE00] text-white px-3.5 py-2 rounded-xl transition-all group"
          >
            <div className="relative">
              <ShoppingBag className="w-5 h-5 text-gray-300 group-hover:text-[#A6FE00] transition-colors" />
              {totalCartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#A6FE00] text-black font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                  {totalCartCount}
                </span>
              )}
            </div>
            <div className="hidden sm:block text-left font-code text-xs">
              <p className="text-[10px] text-gray-400 leading-none">KERANJANG</p>
              <p className="text-[#A6FE00] font-semibold leading-tight mt-0.5">
                Rp {totalCartPrice.toLocaleString('id-ID')}
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Submenu Bar */}
      <div className="lg:hidden bg-[#121212] border-t border-[#222222] px-4 py-2 flex items-center justify-around font-display text-xs">
        <button
          onClick={() => setActiveView('home')}
          className={activeView === 'home' ? 'text-[#A6FE00] font-bold' : 'text-gray-400'}
        >
          Beranda
        </button>
        <button
          onClick={() => setActiveView('builder')}
          className={activeView === 'builder' ? 'text-[#A6FE00] font-bold' : 'text-gray-400'}
        >
          PC Builder ({selectedBuildCount})
        </button>
        <button
          onClick={() => setActiveView('catalog')}
          className={activeView === 'catalog' ? 'text-[#A6FE00] font-bold' : 'text-gray-400'}
        >
          Katalog
        </button>
        <button
          onClick={() => setActiveView('software')}
          className={activeView === 'software' ? 'text-[#FF0D25] font-bold' : 'text-gray-400'}
        >
          Lisensi
        </button>
        <button
          onClick={() => setActiveView('vault')}
          className={activeView === 'vault' ? 'text-cyan-400 font-bold' : 'text-gray-400'}
        >
          Vault
        </button>
        <button
          onClick={() => setActiveView('tracking')}
          className={activeView === 'tracking' ? 'text-[#A6FE00] font-bold' : 'text-gray-400'}
        >
          Lacak
        </button>
        {role === 'admin' && (
          <button
            onClick={() => setActiveView('admin')}
            className={activeView === 'admin' ? 'text-[#FF0D25] font-bold' : 'text-gray-400'}
          >
            Admin
          </button>
        )}
      </div>
    </header>
  );
};
