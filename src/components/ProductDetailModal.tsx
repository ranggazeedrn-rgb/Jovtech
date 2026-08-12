import React from 'react';
import { useApp } from '../context/AppContext';
import { X, CheckCircle2, ShoppingBag, SlidersHorizontal, Cpu, ShieldCheck } from 'lucide-react';

export const ProductDetailModal: React.FC = () => {
  const {
    selectedProductDetail,
    setSelectedProductDetail,
    addToCart,
    selectBuildComponent,
    setActiveView
  } = useApp();

  if (!selectedProductDetail) return null;

  const product = selectedProductDetail;
  const isSoftware = product.tipe === 'software';

  // Map product to PC builder category if hardware
  const getCategoryKey = (catId: number) => {
    switch (catId) {
      case 1: return 'cpu';
      case 2: return 'motherboard';
      case 3: return 'gpu';
      case 4: return 'ram';
      case 5: return 'psu';
      case 6: return 'storage';
      case 7: return 'casing';
      default: return null;
    }
  };

  const builderCatKey = getCategoryKey(product.category_id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="bg-[#121212] border border-[#222222] rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 relative overflow-hidden shadow-2xl">
        {/* Background Grid Accent */}
        <div className="absolute inset-0 bg-blueprint opacity-10 pointer-events-none"></div>

        {/* Close Button */}
        <button
          onClick={() => setSelectedProductDetail(null)}
          className="absolute top-5 right-5 text-gray-400 hover:text-white p-2 rounded-full bg-[#080808] border border-[#222222] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Content Header */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
          <div className="sm:col-span-5 aspect-square rounded-2xl bg-[#080808] border border-[#222222] p-3 flex items-center justify-center overflow-hidden">
            <img
              src={product.gambar}
              alt={product.nama_produk}
              className="w-full h-full object-cover rounded-xl"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="sm:col-span-7 space-y-3">
            <div className="flex items-center gap-2">
              <span className={`px-2.5 py-0.5 rounded-full font-code text-[10px] font-bold border ${
                isSoftware
                  ? 'bg-[#FF0D25]/10 border-[#FF0D25]/40 text-[#FF0D25]'
                  : 'bg-[#A6FE00]/10 border-[#A6FE00]/40 text-[#A6FE00]'
              }`}>
                {isSoftware ? 'DIGITAL LICENSE' : product.spesifikasi_json?.brand || 'HARDWARE'}
              </span>

              <span className="flex items-center gap-1 font-code text-[10px] text-[#A6FE00]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                STOK READY ({product.stok})
              </span>
            </div>

            <h3 className="font-display font-bold text-lg sm:text-xl text-white leading-snug">
              {product.nama_produk}
            </h3>

            <div className="pt-2">
              <p className="text-xs text-gray-400 font-code">HARGA FIX REKOMENDASI</p>
              <p className="text-2xl font-bold font-code text-[#A6FE00]">
                Rp {product.harga.toLocaleString('id-ID')}
              </p>
            </div>
          </div>
        </div>

        {/* Technical Specification Table */}
        <div className="p-4 rounded-2xl bg-[#080808] border border-[#222222] space-y-3 font-code text-xs">
          <h4 className="font-bold text-gray-300 uppercase tracking-wider flex items-center gap-1.5">
            <Cpu className="w-4 h-4 text-[#A6FE00]" />
            SPESIFIKASI TEKNIS DETIL
          </h4>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {product.spesifikasi_json?.brand && (
              <div className="p-2 rounded bg-[#121212] border border-[#222222]">
                <p className="text-[10px] text-gray-500">BRAND</p>
                <p className="font-bold text-white mt-0.5">{product.spesifikasi_json.brand}</p>
              </div>
            )}

            {product.spesifikasi_json?.socket && (
              <div className="p-2 rounded bg-[#121212] border border-[#222222]">
                <p className="text-[10px] text-gray-500">SOCKET CPU/MB</p>
                <p className="font-bold text-[#A6FE00] mt-0.5">{product.spesifikasi_json.socket}</p>
              </div>
            )}

            {product.spesifikasi_json?.wattage !== undefined && (
              <div className="p-2 rounded bg-[#121212] border border-[#222222]">
                <p className="text-[10px] text-gray-500">KONSUMSI DAYA</p>
                <p className="font-bold text-cyan-400 mt-0.5">{product.spesifikasi_json.wattage} Watt</p>
              </div>
            )}

            {product.spesifikasi_json?.vram && (
              <div className="p-2 rounded bg-[#121212] border border-[#222222]">
                <p className="text-[10px] text-gray-500">VRAM MEMORI</p>
                <p className="font-bold text-purple-400 mt-0.5">{product.spesifikasi_json.vram}</p>
              </div>
            )}

            {product.spesifikasi_json?.capacity && (
              <div className="p-2 rounded bg-[#121212] border border-[#222222]">
                <p className="text-[10px] text-gray-500">KAPASITAS</p>
                <p className="font-bold text-pink-400 mt-0.5">{product.spesifikasi_json.capacity}</p>
              </div>
            )}

            {product.spesifikasi_json?.form_factor && (
              <div className="p-2 rounded bg-[#121212] border border-[#222222]">
                <p className="text-[10px] text-gray-500">FORM FACTOR</p>
                <p className="font-bold text-amber-400 mt-0.5">{product.spesifikasi_json.form_factor}</p>
              </div>
            )}
          </div>

          <div className="pt-2">
            <p className="text-[10px] text-gray-500">DESKRIPSI LENGKAP</p>
            <p className="text-gray-300 font-sans text-xs mt-1 leading-relaxed">
              {product.deskripsi}
            </p>
          </div>
        </div>

        {/* Action Buttons Footer */}
        <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {builderCatKey && (
            <button
              onClick={() => {
                selectBuildComponent(builderCatKey, product);
                setSelectedProductDetail(null);
                setActiveView('builder');
              }}
              className="py-3 px-4 rounded-xl bg-[#222222] hover:bg-gray-800 border border-gray-700 text-white font-display text-xs font-bold transition-colors flex items-center justify-center gap-2"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#A6FE00]" />
              Pakai di Custom PC Builder
            </button>
          )}

          <button
            onClick={() => {
              addToCart(product);
              setSelectedProductDetail(null);
            }}
            className="py-3 px-4 rounded-xl bg-[#A6FE00] hover:bg-[#8ee000] text-black font-display text-xs font-bold transition-all shadow-md glow-lime flex items-center justify-center gap-2 sm:col-span-1"
          >
            <ShoppingBag className="w-4 h-4" />
            + Tambahkan Ke Keranjang Belanja
          </button>
        </div>

      </div>
    </div>
  );
};
