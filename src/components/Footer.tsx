import React from 'react';
import { useApp } from '../context/AppContext';
import { Cpu, ShieldCheck, Zap, KeyRound } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setActiveView } = useApp();

  return (
    <footer className="bg-[#080808] border-t border-[#222222] pt-12 pb-8 font-sans relative overflow-hidden">
      {/* Background blueprint grid backdrop */}
      <div className="absolute inset-0 bg-blueprint opacity-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#121212] border border-[#222222] flex items-center justify-center">
                <Cpu className="w-5 h-5 text-[#A6FE00]" />
              </div>
              <span className="font-syne font-extrabold text-xl text-white tracking-wider">
                JOV<span className="text-[#A6FE00]">TECH</span>
              </span>
            </div>

            <p className="text-xs text-[#A0A0A0] leading-relaxed">
              Platform e-commerce &amp; Custom PC Builder modern. Menyediakan hardware flagship (RTX 4090, Intel, Ryzen) dan Lisensi Digital Software dengan Instant Vault Delivery.
            </p>

            <div className="flex items-center gap-2 font-code text-[11px] text-[#A6FE00]">
              <span className="w-2 h-2 rounded-full bg-[#A6FE00] animate-pulse"></span>
              SYS_OPERATIONAL :: v2.4 BLUEPRINT
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-3 font-display text-xs">
            <p className="font-bold text-white uppercase tracking-wider text-sm">NAVIGASI UTAMA</p>
            <ul className="space-y-2 text-[#A0A0A0]">
              <li>
                <button onClick={() => setActiveView('home')} className="hover:text-[#A6FE00] transition-colors">
                  Beranda Website
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('builder')} className="hover:text-[#A6FE00] transition-colors">
                  Interactive PC Builder
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('catalog')} className="hover:text-[#A6FE00] transition-colors">
                  Katalog PC Hardware
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('software')} className="hover:text-[#FF0D25] transition-colors">
                  Digital Software Vault
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('tracking')} className="hover:text-[#A6FE00] text-[#A6FE00] transition-colors font-bold">
                  Lacak Pengiriman Pesanan
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Protection & Guarantees */}
          <div className="space-y-3 font-display text-xs">
            <p className="font-bold text-white uppercase tracking-wider text-sm">JAMINAN LAYANAN</p>
            <ul className="space-y-2 text-[#A0A0A0]">
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#A6FE00]" />
                100% Produk Original Garansi Resmi
              </li>
              <li className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-[#A6FE00]" />
                Validasi Socket &amp; Wattage Real-time
              </li>
              <li className="flex items-center gap-1.5">
                <KeyRound className="w-4 h-4 text-[#FF0D25]" />
                Pengiriman Serial Key &lt; 10 Detik
              </li>
            </ul>
          </div>

          {/* Col 4: Payment Methods & Dispatch */}
          <div className="space-y-3 font-code text-xs">
            <p className="font-bold text-white uppercase tracking-wider text-sm font-display">PEMBAYARAN RESMI</p>
            <p className="text-[#A0A0A0]">
              QRIS Instant, GoPay, OVO, Dana, BCA Virtual Account, Mandiri, &amp; Credit Card.
            </p>
            <div className="p-3 bg-[#121212] border border-[#222222] rounded-xl text-[11px] text-[#A6FE00]">
              GRATIS PACKING KAYU HARDWARE DISPATCH
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-[#222222] flex flex-wrap justify-between items-center gap-4 text-xs font-code text-gray-500">
          <p>© 2026 JOVTECH — Precision Custom PC Builder &amp; Digital License Vault.</p>
          <p>Built with Dark Geometric Cyberpunk Blueprint System.</p>
        </div>
      </div>
    </footer>
  );
};
