import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  SlidersHorizontal,
  ArrowRight,
  ShieldCheck,
  Cpu,
  KeyRound,
  CheckCircle2,
  Zap,
  Truck,
  PackageSearch,
  ChevronDown,
  Star,
  Layers,
  Award,
  Clock,
  Sparkles,
  ArrowUpRight,
  Grid,
  Check
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { setActiveView, products, addToCart, setTrackingSearchQuery } = useApp();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Top featured hardware and software items for spotlight cards
  const featuredGPU = products.find((p) => p.id === 301) || products[0];
  const featuredCPU = products.find((p) => p.id === 101) || products[1];
  const featuredSoftware = products.find((p) => p.id === 801) || products[products.length - 1];

  const faqs = [
    {
      q: 'Bagaimana cara kerja Sistem Validasi Socket di PC Builder JovTech?',
      a: 'Algoritma JovTech secara otomatis memeriksa kecocokan socket CPU (misal LGA1700 atau AM5) dengan Motherboard yang Anda pilih. Jika tidak cocok, sistem akan memberikan peringatan interaktif sehingga merakit PC menjadi 100% aman dan bebas salah.'
    },
    {
      q: 'Berapa lama proses pengiriman Lisensi Software Digital?',
      a: 'Sangat cepat! Setelah pembayaran terverifikasi oleh gateway payment (QRIS, VA, atau Credit Card), kunci lisensi digital langsung dialokasikan dari Vault Pool dan dapat disalin dalam waktu kurang dari 10 detik.'
    },
    {
      q: 'Bagaimana keamanan pengiriman Hardware PC ke luar pulau?',
      a: 'Semua paket Hardware PC dan Custom Rig rakitan wajib dibungkus dengan kardus tebal khusus, bubble wrap premium, serta opsional Peti Kayu Safety Box dengan Asuransi Pengiriman Kargo.'
    },
    {
      q: 'Apakah semua produk di JovTech bergaransi resmi?',
      a: 'Ya, 100% produk hardware di JovTech dipasok dari distributor resmi Indonesia (seperti Synnex Metrodata, Astrindo, NJT) dengan klaim garansi yang didukung penuh oleh layanan purna jual kami.'
    }
  ];

  return (
    <div className="bg-[#080808] text-white font-sans relative overflow-hidden space-y-16 lg:space-y-24 pb-20">
      
      {/* Background Animated Blueprint Grid Pattern */}
      <div className="absolute inset-0 bg-animated-grid opacity-30 pointer-events-none"></div>

      {/* ================= HERO SECTION ================= */}
      <section className="relative pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-[#222222]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#121212] border border-[#222222] text-xs font-code text-[#A6FE00]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#A6FE00] animate-ping"></span>
                <span className="text-white font-bold">PLATFORM RAKIT PC CUSTOM</span>
                <span className="text-gray-600">|</span>
                <span className="text-cyan-400 font-bold">VAULT LISENSI RESMI</span>
              </div>

              <h1 className="font-syne font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-[1.08]">
                RAKIT PC RIG <br />
                <span className="bg-gradient-to-r from-white via-gray-200 to-[#A6FE00] bg-clip-text text-transparent">
                  PRESISI &amp; INSTANT VAULT
                </span>
              </h1>

              <p className="text-base sm:text-xl text-[#A0A0A0] max-w-2xl font-sans leading-relaxed">
                Platform ekosistem hardware &amp; software terdepan. Didukung oleh <strong className="text-white font-semibold">Custom PC Builder dengan validasi socket otomatis</strong>, stok hardware flagship resmi, serta <strong className="text-[#A6FE00] font-semibold">pengiriman lisensi digital otomatis &lt; 10 detik</strong>.
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => setActiveView('builder')}
                  className="px-8 py-4.5 rounded-2xl bg-[#A6FE00] hover:bg-[#8ee000] text-black font-display font-extrabold text-sm tracking-wide transition-all shadow-xl glow-lime flex items-center gap-2.5 group cursor-pointer"
                >
                  <SlidersHorizontal className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
                  Mulai Rakit PC Custom
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => setActiveView('catalog')}
                  className="px-8 py-4.5 rounded-2xl bg-[#121212] hover:bg-[#1f1f1f] border border-[#333333] hover:border-[#A6FE00] text-white font-display font-bold text-sm transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Grid className="w-4 h-4 text-[#A6FE00]" />
                  Jelajahi Katalog Hardware
                </button>

                <button
                  onClick={() => setActiveView('tracking')}
                  className="px-6 py-4.5 rounded-2xl bg-[#121212] hover:bg-[#1f1f1f] border border-cyan-500/40 text-cyan-400 font-display font-bold text-sm transition-all flex items-center gap-2 cursor-pointer hover:border-cyan-400"
                >
                  <PackageSearch className="w-4 h-4" />
                  Lacak Resi Pesanan
                </button>
              </div>

              {/* Stats Bar */}
              <div className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-[#222222]">
                <div>
                  <p className="font-syne font-extrabold text-2xl text-white">12.500+</p>
                  <p className="text-xs text-gray-400 font-code mt-0.5">PC RAKITAN TERKIRIM</p>
                </div>
                <div>
                  <p className="font-syne font-extrabold text-2xl text-[#A6FE00]">&lt; 10 DETIK</p>
                  <p className="text-xs text-gray-400 font-code mt-0.5">VAULT LISENSI SPEED</p>
                </div>
                <div>
                  <p className="font-syne font-extrabold text-2xl text-cyan-400">100% ORI</p>
                  <p className="text-xs text-gray-400 font-code mt-0.5">GARANSI RESMI ID</p>
                </div>
                <div>
                  <p className="font-syne font-extrabold text-2xl text-amber-400">4.9 / 5.0</p>
                  <p className="text-xs text-gray-400 font-code mt-0.5">RATING PELANGGAN</p>
                </div>
              </div>

            </div>

            {/* Right Side Featured Spotlight Card */}
            <div className="lg:col-span-5 relative space-y-5">
              
              {/* Hardware Spotlight Banner */}
              <div className="p-6 bg-[#121212] border border-[#222222] hover:border-[#A6FE00] rounded-3xl transition-all duration-300 relative group overflow-hidden shadow-2xl">
                <div className="flex justify-between items-start mb-4">
                  <span className="px-3 py-1 rounded-full bg-[#A6FE00]/10 border border-[#A6FE00]/30 text-[#A6FE00] font-code text-xs font-bold">
                    FLAGSHIP HARDWARE
                  </span>
                  <span className="text-xs font-code text-gray-400">STOK {featuredGPU.stok} UNIT</span>
                </div>

                <div className="grid grid-cols-12 gap-4 items-center">
                  <div className="col-span-7 space-y-2">
                    <h3 className="font-display font-bold text-base text-white group-hover:text-[#A6FE00] transition-colors leading-snug">
                      {featuredGPU.nama_produk}
                    </h3>
                    <p className="text-xs text-gray-400 line-clamp-2">
                      {featuredGPU.deskripsi}
                    </p>
                    <div className="pt-2">
                      <p className="text-[10px] text-gray-500 font-code">HARGA SPESIAL</p>
                      <p className="text-xl font-extrabold font-code text-[#A6FE00]">
                        Rp {featuredGPU.harga.toLocaleString('id-ID')}
                      </p>
                    </div>
                  </div>

                  <div className="col-span-5">
                    <div className="aspect-square rounded-2xl bg-[#080808] border border-[#222222] p-2 flex items-center justify-center overflow-hidden">
                      <img
                        src={featuredGPU.gambar}
                        alt=""
                        className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#222222] flex justify-between items-center gap-3">
                  <button
                    onClick={() => addToCart(featuredGPU)}
                    className="w-full py-3 rounded-xl bg-[#222222] hover:bg-[#A6FE00] hover:text-black font-display font-bold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Cpu className="w-4 h-4" />
                    Tambah ke Keranjang
                  </button>
                </div>
              </div>

              {/* Digital Vault Quick Access */}
              <div className="p-5 bg-[#121212] border border-[#FF0D25]/40 rounded-3xl relative overflow-hidden flex items-center justify-between gap-4 group hover:border-[#FF0D25] transition-all">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <KeyRound className="w-4 h-4 text-[#FF0D25]" />
                    <span className="font-code text-xs text-[#FF0D25] font-bold">DIGITAL VAULT UNLOCKED</span>
                  </div>
                  <p className="font-display font-bold text-sm text-white">
                    {featuredSoftware.nama_produk}
                  </p>
                  <p className="text-xs font-code text-[#A6FE00] font-bold">
                    Rp {featuredSoftware.harga.toLocaleString('id-ID')}
                  </p>
                </div>

                <button
                  onClick={() => setActiveView('software')}
                  className="px-4 py-2.5 rounded-xl bg-[#FF0D25] hover:bg-red-600 text-white font-display font-bold text-xs shrink-0 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  Klaim Key
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ================= SECTION 2: THE 3 CORE PILLARS OF JOVTECH ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#121212] border border-[#222222] text-xs font-code text-cyan-400">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            EKOSISTEM UTAMA JOVTECH
          </div>
          <h2 className="font-syne font-extrabold text-3xl sm:text-4xl text-white">
            FITUR UNGGULAN &amp; LAYANAN PRESISI
          </h2>
          <p className="text-xs sm:text-sm text-gray-400">
            Dirancang khusus untuk peminat gaming enthusiast, pekerja kreatif, dan profesional IT yang membutuhkan keandalan tanpa kompromi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Pillar 1: Custom PC Builder */}
          <div className="p-8 bg-[#121212] border border-[#222222] hover:border-[#A6FE00] rounded-3xl space-y-6 transition-all group flex flex-col justify-between shadow-xl">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#A6FE00]/10 border border-[#A6FE00]/30 text-[#A6FE00] flex items-center justify-center">
                <SlidersHorizontal className="w-6 h-6" />
              </div>

              <h3 className="font-syne font-bold text-xl text-white group-hover:text-[#A6FE00] transition-colors">
                Precision PC Builder Engine
              </h3>

              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-sans">
                Algoritma pemeriksa kecocokan socket otomatis (Intel LGA1700, AMD AM5/AM4), kalkulasi watt konsumsi daya PSU, serta estimasi total biaya secara langsung.
              </p>

              <ul className="space-y-2 font-code text-xs text-gray-300">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#A6FE00]" /> Validation Socket Matching
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#A6FE00]" /> PSU Power Safety Estimator
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#A6FE00]" /> Build Direct to Cart
                </li>
              </ul>
            </div>

            <button
              onClick={() => setActiveView('builder')}
              className="w-full py-3.5 rounded-2xl bg-[#080808] border border-[#222222] group-hover:border-[#A6FE00] group-hover:bg-[#A6FE00] group-hover:text-black font-display font-bold text-xs text-white transition-all flex items-center justify-center gap-2 cursor-pointer mt-4"
            >
              Mulai Merakit PC
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Pillar 2: Instant Software Vault */}
          <div className="p-8 bg-[#121212] border border-[#222222] hover:border-[#FF0D25] rounded-3xl space-y-6 transition-all group flex flex-col justify-between shadow-xl">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#FF0D25]/10 border border-[#FF0D25]/30 text-[#FF0D25] flex items-center justify-center">
                <KeyRound className="w-6 h-6" />
              </div>

              <h3 className="font-syne font-bold text-xl text-white group-hover:text-[#FF0D25] transition-colors">
                Instant Software Vault
              </h3>

              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-sans">
                Pengiriman serial key lisensi digital otomatis untuk Windows 11, Office, Antivirus, dan IDM dalam hitungan kurang dari 10 detik setelah pembayaran.
              </p>

              <ul className="space-y-2 font-code text-xs text-gray-300">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF0D25]" /> 100% Original Genuine License
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF0D25]" /> Auto Key Dispatch System
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF0D25]" /> Lifetime Activation Guarantee
                </li>
              </ul>
            </div>

            <button
              onClick={() => setActiveView('software')}
              className="w-full py-3.5 rounded-2xl bg-[#080808] border border-[#222222] group-hover:border-[#FF0D25] group-hover:bg-[#FF0D25] group-hover:text-white font-display font-bold text-xs text-white transition-all flex items-center justify-center gap-2 cursor-pointer mt-4"
            >
              Buka Vault Lisensi
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Pillar 3: Real-Time Order & Resi Tracker */}
          <div className="p-8 bg-[#121212] border border-[#222222] hover:border-cyan-400 rounded-3xl space-y-6 transition-all group flex flex-col justify-between shadow-xl">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center">
                <Truck className="w-6 h-6" />
              </div>

              <h3 className="font-syne font-bold text-xl text-white group-hover:text-cyan-400 transition-colors">
                Live Dispatch &amp; Tracking
              </h3>

              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-sans">
                Lacak pengiriman ekspedisi hardware kargo Anda dengan visual progress bar interaktif, estimasi tanggal tiba yang dihitung otomatis, dan bukti resi.
              </p>

              <ul className="space-y-2 font-code text-xs text-gray-300">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-cyan-400" /> Visual Step Progress Indicator
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-cyan-400" /> Wooden Packing Protection
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-cyan-400" /> Estimated Delivery Calculation
                </li>
              </ul>
            </div>

            <button
              onClick={() => setActiveView('tracking')}
              className="w-full py-3.5 rounded-2xl bg-[#080808] border border-[#222222] group-hover:border-cyan-400 group-hover:bg-cyan-500 group-hover:text-black font-display font-bold text-xs text-white transition-all flex items-center justify-center gap-2 cursor-pointer mt-4"
            >
              Lacak Pengiriman
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      {/* ================= SECTION 3: FEATURED SPOTLIGHT SHOWCASE ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#222222] pb-4">
          <div>
            <h2 className="font-syne font-bold text-2xl sm:text-3xl text-white">
              PRODUCT SHOWCASE SPOTLIGHT
            </h2>
            <p className="text-xs text-gray-400 font-code mt-0.5">
              KOMPONEN HARDWARE FLAGSHIP &amp; SOFTWARE FAVORIT TERPOPULER
            </p>
          </div>

          <button
            onClick={() => setActiveView('catalog')}
            className="px-5 py-2.5 rounded-xl bg-[#121212] border border-[#333333] hover:border-[#A6FE00] text-xs font-display font-bold text-white transition-all flex items-center gap-2 cursor-pointer"
          >
            Lihat Semua Katalog Produk
            <ArrowUpRight className="w-4 h-4 text-[#A6FE00]" />
          </button>
        </div>

        {/* Featured Products Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.slice(0, 3).map((product) => (
            <div
              key={product.id}
              className="p-6 bg-[#121212] border border-[#222222] hover:border-[#A6FE00] rounded-3xl transition-all space-y-4 group flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="aspect-video w-full bg-[#080808] rounded-2xl border border-[#222222] p-4 flex items-center justify-center overflow-hidden">
                  <img
                    src={product.gambar}
                    alt={product.nama_produk}
                    className="max-h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="flex justify-between items-center text-xs font-code">
                  <span className="px-2.5 py-0.5 rounded bg-[#222222] text-gray-300 uppercase">
                    {product.tipe}
                  </span>
                  <span className="text-[#A6FE00]">STOK: {product.stok}</span>
                </div>

                <h3 className="font-display font-bold text-base text-white group-hover:text-[#A6FE00] transition-colors leading-snug">
                  {product.nama_produk}
                </h3>

                <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                  {product.deskripsi}
                </p>
              </div>

              <div className="pt-3 border-t border-[#222222] flex justify-between items-center">
                <div>
                  <p className="text-[10px] text-gray-500 font-code">HARGA</p>
                  <p className="text-base font-extrabold font-code text-[#A6FE00]">
                    Rp {product.harga.toLocaleString('id-ID')}
                  </p>
                </div>

                <button
                  onClick={() => addToCart(product)}
                  className="px-4 py-2.5 rounded-xl bg-[#222222] hover:bg-[#A6FE00] hover:text-black font-display font-bold text-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Cpu className="w-3.5 h-3.5" />
                  + Beli
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= SECTION 4: CUSTOMER REVIEWS & TESTIMONIALS ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-code text-amber-400 font-bold uppercase tracking-wider">
            TESTIMONIAL &amp; SOCIAL PROOF
          </span>
          <h2 className="font-syne font-extrabold text-3xl text-white">
            APA KATA GAMER &amp; BUILDER PROFESIONAL
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-[#121212] border border-[#222222] rounded-3xl space-y-4">
            <div className="flex text-amber-400 gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-xs text-gray-300 italic leading-relaxed font-sans">
              "PC Builder JovTech sangat membantu! Sistem otomatis mengecek socket AM5 dan wattage PSU 850W sehingga rakitan RTX 4080 saya benar-benar pas tanpa kendala saat pertama kali dinyalakan."
            </p>
            <div className="pt-2 border-t border-[#222222] font-code text-xs">
              <p className="font-bold text-white">Reza Pratama</p>
              <p className="text-gray-500 text-[11px]">Streamer &amp; Content Creator</p>
            </div>
          </div>

          <div className="p-6 bg-[#121212] border border-[#222222] rounded-3xl space-y-4">
            <div className="flex text-amber-400 gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-xs text-gray-300 italic leading-relaxed font-sans">
              "Beli Windows 11 Pro license key di Digital Vault hanya butuh waktu 5 detik. Begitu QRIS sukses, kunci lisensi langsung aktif dan terikat ke akun Microsoft saya. Mantap!"
            </p>
            <div className="pt-2 border-t border-[#222222] font-code text-xs">
              <p className="font-bold text-white">Diandra Kusuma</p>
              <p className="text-gray-500 text-[11px]">Software Engineer</p>
            </div>
          </div>

          <div className="p-6 bg-[#121212] border border-[#222222] rounded-3xl space-y-4">
            <div className="flex text-amber-400 gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-xs text-gray-300 italic leading-relaxed font-sans">
              "Fitur Lacak Resi sangat transparan. Saya bisa melihat progress peti kayu untuk pengiriman PC kargo ke Surabaya secara real-time. Paket tiba selamat tanpa cacat."
            </p>
            <div className="pt-2 border-t border-[#222222] font-code text-xs">
              <p className="font-bold text-white">Budi Santoso</p>
              <p className="text-gray-500 text-[11px]">Surabaya Custom Rig Owner</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 5: FAQ ACCORDION ================= */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-code text-cyan-400 font-bold uppercase tracking-wider">
            PERTANYAAN UMUM (FAQ)
          </span>
          <h2 className="font-syne font-extrabold text-3xl text-white">
            HAL YANG SERING DITANYAKAN
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="bg-[#121212] border border-[#222222] rounded-2xl overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full p-5 text-left font-display font-bold text-sm text-white flex justify-between items-center gap-4 cursor-pointer hover:text-[#A6FE00] transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#A6FE00]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-xs text-gray-400 font-sans leading-relaxed border-t border-[#1a1a1a] pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= SECTION 6: FINAL CTA BANNER ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-10 bg-gradient-to-r from-[#121212] via-[#1a1a1a] to-[#121212] border border-[#A6FE00]/40 rounded-3xl text-center space-y-6 relative overflow-hidden shadow-2xl">
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-[#A6FE00]/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <h2 className="font-syne font-extrabold text-3xl sm:text-4xl text-white max-w-2xl mx-auto leading-tight">
            SIAP MERAKIT PC RIG IMPIAN &amp; MEMBUKA LISENSI DIGITAL ANDA?
          </h2>

          <p className="text-xs sm:text-sm text-gray-300 max-w-xl mx-auto font-sans">
            Mulai dari validasi komponen hardware hingga pengiriman lisensi instant, JovTech menyediakan ekosistem terlengkap untuk kebutuhan komputer Anda.
          </p>

          <div className="flex flex-wrap justify-center items-center gap-4 pt-2">
            <button
              onClick={() => setActiveView('builder')}
              className="px-8 py-4 rounded-2xl bg-[#A6FE00] hover:bg-[#8ee000] text-black font-display font-extrabold text-xs sm:text-sm tracking-wide transition-all shadow-xl glow-lime flex items-center gap-2 cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Buka Custom PC Builder
            </button>

            <button
              onClick={() => setActiveView('software')}
              className="px-8 py-4 rounded-2xl bg-[#121212] hover:bg-[#222222] border border-[#FF0D25]/50 text-white font-display font-bold text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer"
            >
              <KeyRound className="w-4 h-4 text-[#FF0D25]" />
              Buka Vault Lisensi Digital
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
