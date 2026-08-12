import React from 'react';
import { useApp } from '../context/AppContext';
import { KeyRound, Zap, CheckCircle2, Lock, ShoppingBag } from 'lucide-react';

export const SoftwareVaultSection: React.FC = () => {
  const { products, addToCart, setActiveView } = useApp();

  const softwareProducts = products.filter((p) => p.tipe === 'software');

  return (
    <div className="py-8 bg-[#080808] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Banner Title */}
        <div className="p-8 bg-[#121212] border border-[#FF0D25]/40 rounded-3xl relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF0D25]/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute inset-0 bg-blueprint opacity-20 pointer-events-none"></div>

          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF0D25]/10 border border-[#FF0D25]/40 text-[#FF0D25] text-xs font-code font-bold">
              <Zap className="w-3.5 h-3.5" />
              INSTANT DIGITAL DISPATCH SYSTEM &lt; 10 DETIK
            </div>

            <h2 className="font-syne font-extrabold text-3xl sm:text-4xl text-white leading-tight">
              LISENSI DIGITAL SOFTWARE &amp; <span className="text-[#FF0D25]">INSTANT VAULT</span>
            </h2>

            <p className="text-sm sm:text-base text-[#A0A0A0] font-sans leading-relaxed">
              Beli lisensi resmi Windows 11 Pro, Office 2024, Kaspersky, dan IDM. Setelah pembayaran terkonfirmasi, serial key akan <strong className="text-white">langsung muncul otomatis di Vault akun Anda</strong> tanpa perlu menunggu konfirmasi admin manual!
            </p>

            <div className="pt-2 flex flex-wrap gap-4 font-code text-xs">
              <span className="flex items-center gap-1.5 text-[#A6FE00]">
                <CheckCircle2 className="w-4 h-4" /> 100% Retail Original Key
              </span>
              <span className="flex items-center gap-1.5 text-[#A6FE00]">
                <CheckCircle2 className="w-4 h-4" /> Permanen Aktivasi Online
              </span>
              <span className="flex items-center gap-1.5 text-[#A6FE00]">
                <CheckCircle2 className="w-4 h-4" /> Garansi Replace 100%
              </span>
            </div>
          </div>
        </div>

        {/* 3 Step Instant Process Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-display text-xs">
          <div className="p-5 bg-[#121212] border border-[#222222] rounded-2xl space-y-2">
            <div className="w-8 h-8 rounded-lg bg-[#FF0D25]/20 text-[#FF0D25] flex items-center justify-center font-code font-bold text-sm">
              01
            </div>
            <h4 className="font-bold text-sm text-white">Pilih Produk Lisensi</h4>
            <p className="text-[#A0A0A0] text-xs leading-relaxed">
              Pilih produk software yang Anda butuhkan (Windows, Office, Antivirus).
            </p>
          </div>

          <div className="p-5 bg-[#121212] border border-[#222222] rounded-2xl space-y-2">
            <div className="w-8 h-8 rounded-lg bg-[#A6FE00]/20 text-[#A6FE00] flex items-center justify-center font-code font-bold text-sm">
              02
            </div>
            <h4 className="font-bold text-sm text-white">Bayar QRIS / E-Wallet</h4>
            <p className="text-[#A0A0A0] text-xs leading-relaxed">
              Selesaikan pembayaran menggunakan QRIS, GoPay, OVO, atau Virtual Account.
            </p>
          </div>

          <div className="p-5 bg-[#121212] border border-[#222222] rounded-2xl space-y-2">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-code font-bold text-sm">
              03
            </div>
            <h4 className="font-bold text-sm text-white">Vault Unlocked Instant</h4>
            <p className="text-[#A0A0A0] text-xs leading-relaxed">
              Serial Key langsung dapat di-copy dari dashboard Vault dan dikirim ke email Anda.
            </p>
          </div>
        </div>

        {/* Products Grid */}
        <div className="space-y-4">
          <h3 className="font-syne font-bold text-xl text-white flex items-center gap-2">
            <KeyRound className="w-5 h-5 text-[#FF0D25]" />
            KATALOG PRODUK LISENSI VAULT
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {softwareProducts.map((prod) => (
              <div
                key={prod.id}
                className="bg-[#121212] border border-[#222222] hover:border-[#FF0D25] rounded-2xl p-5 transition-all duration-300 flex flex-col justify-between gap-4 group shadow-xl"
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FF0D25]/10 border border-[#FF0D25]/30 text-[#FF0D25] font-code text-[10px] font-bold">
                      INSTANT VAULT
                    </span>
                    <span className="text-[10px] font-code text-[#A6FE00]">READY</span>
                  </div>

                  <div className="aspect-video w-full rounded-xl bg-[#080808] border border-[#222222] p-2 flex items-center justify-center overflow-hidden relative">
                    <img
                      src={prod.gambar}
                      alt={prod.nama_produk}
                      className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <h4 className="font-display font-bold text-sm text-white group-hover:text-[#FF0D25] transition-colors line-clamp-2">
                    {prod.nama_produk}
                  </h4>

                  <p className="text-xs text-[#A0A0A0] line-clamp-2">
                    {prod.deskripsi}
                  </p>

                  <div className="p-2.5 rounded-xl bg-[#080808] border border-[#222222] font-code text-[11px] space-y-1">
                    <p className="text-gray-400">Tipe Key: <span className="text-white">{prod.spesifikasi_json?.license_type || 'Retail Original'}</span></p>
                    <p className="text-gray-400">Pengiriman: <span className="text-[#A6FE00]">Instant Vault</span></p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#222222] space-y-2">
                  <div className="flex justify-between items-baseline">
                    <span className="text-[10px] text-gray-400 font-code">HARGA FIX</span>
                    <span className="font-code font-bold text-base text-[#FF0D25]">
                      Rp {prod.harga.toLocaleString('id-ID')}
                    </span>
                  </div>

                  <button
                    onClick={() => addToCart(prod)}
                    className="w-full py-2.5 rounded-xl bg-[#FF0D25] hover:bg-red-600 text-white font-display font-bold text-xs transition-all shadow-md glow-red flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Beli Lisensi Sekarang
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Vault Preview Card */}
        <div className="p-6 bg-[#121212] border border-[#222222] rounded-2xl font-code space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <Lock className="w-4 h-4 text-cyan-400" />
              SIMULASI VAULT KEY ANGGOTA
            </div>
            <button
              onClick={() => setActiveView('vault')}
              className="text-xs text-cyan-400 hover:underline"
            >
              Buka Dashboard Vault Saya &rarr;
            </button>
          </div>

          <div className="p-4 bg-[#080808] border border-[#222222] rounded-xl flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-[10px] text-gray-500">CONTOH FORMAT SERIAL KEY DI VAULT</p>
              <p className="text-sm font-bold text-[#A6FE00] tracking-wider mt-0.5">
                W11PRO-JV89-2900-XPLT-8812
              </p>
            </div>
            <span className="px-3 py-1 rounded bg-[#A6FE00]/10 border border-[#A6FE00]/30 text-[#A6FE00] text-xs">
              STATUS: UNLOCKED &amp; READY
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};
