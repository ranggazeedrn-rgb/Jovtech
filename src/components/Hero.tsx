import React from 'react';
import { useApp } from '../context/AppContext';
import { SlidersHorizontal, ArrowRight, ShieldCheck, Cpu, KeyRound, CheckCircle2, Zap } from 'lucide-react';

export const Hero: React.FC = () => {
  const { setActiveView, products, addToCart } = useApp();

  // Pick top featured items for hero banner (RTX 4090 and Win 11 Pro)
  const featuredGPU = products.find((p) => p.id === 301) || products[0];
  const featuredSoftware = products.find((p) => p.id === 801) || products[products.length - 1];

  return (
    <section className="relative overflow-hidden bg-[#080808] border-b border-[#222222] pt-8 pb-16 lg:py-20">
      {/* Blueprint Grid Lines Background */}
      <div className="absolute inset-0 bg-blueprint opacity-60 pointer-events-none"></div>

      {/* Neon Glow Radial Spheres */}
      <div className="absolute -top-32 left-1/4 w-96 h-96 bg-[#A6FE00]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/2 right-10 w-80 h-80 bg-[#FF0D25]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Pill Badge Header */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#121212] border border-[#222222] text-xs font-code text-[#A6FE00]">
              <span className="w-2 h-2 rounded-full bg-[#A6FE00] animate-ping"></span>
              <span className="text-white">CYBERPUNK ENGINE</span>
              <span className="text-gray-500">|</span>
              <span>COMPATIBILITY READY</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-syne font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[1.1]">
              PLATFORM RAKIT <span className="bg-gradient-to-r from-white via-gray-300 to-[#A6FE00] bg-clip-text text-transparent">PC CUSTOM</span> &amp; VAULT LISENSI
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-[#A0A0A0] max-w-2xl font-sans leading-relaxed">
              JovTech menghadirkan <strong className="text-white font-semibold">Custom PC Builder presisi</strong> dengan validasi socket real-time, stok hardware flagship (RTX 4090, Intel i9, Ryzen X3D), dan <strong className="text-[#A6FE00] font-semibold">pengiriman lisensi digital instant &lt; 10 detik</strong>.
            </p>

            {/* Quick Access CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={() => setActiveView('builder')}
                className="px-7 py-4 rounded-full bg-[#A6FE00] hover:bg-[#8ee000] text-black font-display font-bold text-sm tracking-wide transition-all shadow-lg glow-lime flex items-center gap-2 group"
              >
                <SlidersHorizontal className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
                Mulai Rakit PC Sekarang
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => setActiveView('catalog')}
                className="px-7 py-4 rounded-full bg-[#121212] hover:bg-[#1a1a1a] border border-[#222222] hover:border-[#A6FE00] text-white font-display font-medium text-sm transition-all flex items-center gap-2"
              >
                Katalog Produk Hardware
              </button>
            </div>

            {/* Micro Feature Bullet Grid */}
            <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[#222222]/80">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#A6FE00] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-white font-display">Socket Matcher</p>
                  <p className="text-[11px] text-[#A0A0A0]">CPU &amp; MB Compatibility</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#FF0D25] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-white font-display">100% Ori &amp; Garansi</p>
                  <p className="text-[11px] text-[#A0A0A0]">Distributor Resmi ID</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Zap className="w-4 h-4 text-[#A6FE00] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-white font-display">Instant Vault</p>
                  <p className="text-[11px] text-[#A0A0A0]">Key Software Otomatis</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Featured Banner Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative z-10 space-y-4">
              
              {/* Hardware Hero Card */}
              <div className="p-5 bg-[#121212] border border-[#222222] hover:border-[#A6FE00] rounded-2xl transition-all duration-300 relative group overflow-hidden shadow-2xl">
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#A6FE00]/10 rounded-full blur-2xl group-hover:bg-[#A6FE00]/20 transition-all"></div>
                
                <div className="flex justify-between items-start mb-3">
                  <span className="px-2.5 py-1 rounded-full bg-[#A6FE00]/10 border border-[#A6FE00]/30 text-[#A6FE00] font-code text-[11px] font-bold">
                    HOT FLAGSHIP
                  </span>
                  <span className="text-xs font-code text-gray-400">STOK: {featuredGPU.stok} READY</span>
                </div>

                <div className="grid grid-cols-12 gap-4 items-center">
                  <div className="col-span-7 space-y-2">
                    <h3 className="font-display font-bold text-base text-white group-hover:text-[#A6FE00] transition-colors leading-snug">
                      {featuredGPU.nama_produk}
                    </h3>
                    <p className="text-xs text-[#A0A0A0] line-clamp-2">
                      {featuredGPU.deskripsi}
                    </p>
                    <div className="pt-1">
                      <p className="text-xs text-gray-400 font-code">HARGA SPECIAL</p>
                      <p className="text-lg font-bold font-code text-[#A6FE00]">
                        Rp {featuredGPU.harga.toLocaleString('id-ID')}
                      </p>
                    </div>
                  </div>

                  <div className="col-span-5">
                    <div className="aspect-square rounded-xl bg-[#080808] border border-[#222222] p-2 flex items-center justify-center overflow-hidden">
                      <img
                        src={featuredGPU.gambar}
                        alt={featuredGPU.nama_produk}
                        className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#222222] flex justify-between items-center">
                  <button
                    onClick={() => addToCart(featuredGPU)}
                    className="w-full py-2 rounded-xl bg-[#222222] hover:bg-[#A6FE00] hover:text-black font-display font-semibold text-xs transition-colors flex items-center justify-center gap-2"
                  >
                    <Cpu className="w-4 h-4" />
                    Tambah ke Keranjang
                  </button>
                </div>
              </div>

              {/* Software Instant Delivery Vault Banner */}
              <div className="p-4 bg-[#121212] border border-[#FF0D25]/40 rounded-2xl relative overflow-hidden flex items-center justify-between gap-4 group">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <KeyRound className="w-4 h-4 text-[#FF0D25]" />
                    <span className="font-code text-xs text-[#FF0D25] font-bold">DIGITAL VAULT UNLOCKED</span>
                  </div>
                  <h4 className="font-display text-sm font-bold text-white">
                    {featuredSoftware.nama_produk}
                  </h4>
                  <p className="text-xs text-[#A6FE00] font-code font-bold">
                    Rp {featuredSoftware.harga.toLocaleString('id-ID')}
                  </p>
                </div>

                <button
                  onClick={() => addToCart(featuredSoftware)}
                  className="shrink-0 px-4 py-2.5 rounded-xl bg-[#FF0D25] hover:bg-red-600 text-white font-display font-bold text-xs transition-all shadow-md glow-red"
                >
                  Beli Instant
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
