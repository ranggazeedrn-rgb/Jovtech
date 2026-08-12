import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { Product, CategoryType } from '../types';
import {
  Search,
  Filter,
  CheckCircle2,
  Clock,
  ShoppingBag,
  Info,
  KeyRound,
  Grid,
  Layers,
  Sparkles
} from 'lucide-react';

export const Catalog: React.FC = () => {
  const {
    products,
    addToCart,
    setSelectedProductDetail,
    globalSearch,
    setGlobalSearch
  } = useApp();

  const [selectedType, setSelectedType] = useState<'all' | CategoryType>('all');
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | 'all'>('all');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [selectedSocket, setSelectedSocket] = useState<string>('all');

  // Extract unique brands and sockets
  const availableBrands = useMemo(() => {
    const brands = new Set<string>();
    products.forEach((p) => {
      if (p.spesifikasi_json?.brand) brands.add(p.spesifikasi_json.brand);
    });
    return Array.from(brands);
  }, [products]);

  const availableSockets = useMemo(() => {
    const sockets = new Set<string>();
    products.forEach((p) => {
      if (p.spesifikasi_json?.socket) sockets.add(p.spesifikasi_json.socket);
    });
    return Array.from(sockets);
  }, [products]);

  // Filtered Products List
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Search
      if (
        globalSearch &&
        !p.nama_produk.toLowerCase().includes(globalSearch.toLowerCase()) &&
        !p.deskripsi.toLowerCase().includes(globalSearch.toLowerCase())
      ) {
        return false;
      }

      // Type Filter
      if (selectedType !== 'all' && p.tipe !== selectedType) {
        return false;
      }

      // Category Filter
      if (selectedCategoryId !== 'all' && p.category_id !== selectedCategoryId) {
        return false;
      }

      // Brand Filter
      if (selectedBrand !== 'all' && p.spesifikasi_json?.brand !== selectedBrand) {
        return false;
      }

      // Socket Filter
      if (selectedSocket !== 'all' && p.spesifikasi_json?.socket !== selectedSocket) {
        return false;
      }

      return true;
    });
  }, [
    products,
    globalSearch,
    selectedType,
    selectedCategoryId,
    selectedBrand,
    selectedSocket
  ]);

  return (
    <div className="py-8 bg-[#080808] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Catalog Banner Header */}
        <div className="p-6 bg-[#121212] border border-[#222222] rounded-2xl relative overflow-hidden flex flex-wrap items-center justify-between gap-4">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blueprint opacity-30 pointer-events-none"></div>
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#222222] text-xs font-code text-[#A6FE00] mb-2">
              <Grid className="w-3.5 h-3.5 text-[#A6FE00]" />
              HARDWARE &amp; DIGITAL VAULT CATALOG
            </div>
            <h2 className="font-syne font-extrabold text-2xl sm:text-3xl text-white">
              KATALOG <span className="text-[#A6FE00]">PRODUK</span> &amp; FILTER PRESISI
            </h2>
            <p className="text-xs sm:text-sm text-[#A0A0A0] mt-1 font-sans">
              Temukan spesifikasi GPU, CPU, RAM, hingga lisensi digital original dengan indikator stok real-time.
            </p>
          </div>
        </div>

        {/* Filter Toolbar & Controls */}
        <div className="p-5 bg-[#121212] border border-[#222222] rounded-2xl space-y-4">
          
          {/* Top Row: Type Pills & Search */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 font-display text-xs">
              <button
                onClick={() => {
                  setSelectedType('all');
                  setSelectedCategoryId('all');
                }}
                className={`px-4 py-2 rounded-xl transition-all ${
                  selectedType === 'all'
                    ? 'bg-[#A6FE00] text-black font-bold shadow-md'
                    : 'bg-[#080808] text-gray-300 border border-[#222222] hover:text-white'
                }`}
              >
                Semua Produk ({products.length})
              </button>

              <button
                onClick={() => {
                  setSelectedType('hardware');
                  setSelectedCategoryId('all');
                }}
                className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
                  selectedType === 'hardware'
                    ? 'bg-[#A6FE00] text-black font-bold shadow-md'
                    : 'bg-[#080808] text-gray-300 border border-[#222222] hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                PC Hardware
              </button>

              <button
                onClick={() => {
                  setSelectedType('software');
                  setSelectedCategoryId(8);
                }}
                className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
                  selectedType === 'software'
                    ? 'bg-[#FF0D25] text-white font-bold shadow-md glow-red'
                    : 'bg-[#080808] text-gray-300 border border-[#222222] hover:text-white'
                }`}
              >
                <KeyRound className="w-3.5 h-3.5 text-[#FF0D25]" />
                Lisensi Digital
              </button>
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Cari kata kunci..."
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                className="w-full bg-[#080808] border border-[#222222] focus:border-[#A6FE00] rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none font-code"
              />
            </div>
          </div>

          {/* Bottom Row: Brand & Socket Filters */}
          <div className="pt-3 border-t border-[#222222] flex flex-wrap items-center gap-3 font-code text-xs">
            <span className="text-gray-400 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5 text-[#A6FE00]" />
              FILTER PRESISI:
            </span>

            {/* Brand Dropdown */}
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="bg-[#080808] border border-[#222222] focus:border-[#A6FE00] text-gray-200 rounded-lg px-3 py-1.5 text-xs focus:outline-none"
            >
              <option value="all">Semua Brand</option>
              {availableBrands.map((b) => (
                <option key={b} value={b}>
                  Brand: {b}
                </option>
              ))}
            </select>

            {/* Socket Dropdown */}
            {availableSockets.length > 0 && (
              <select
                value={selectedSocket}
                onChange={(e) => setSelectedSocket(e.target.value)}
                className="bg-[#080808] border border-[#222222] focus:border-[#A6FE00] text-gray-200 rounded-lg px-3 py-1.5 text-xs focus:outline-none"
              >
                <option value="all">Semua Socket</option>
                {availableSockets.map((s) => (
                  <option key={s} value={s}>
                    Socket: {s}
                  </option>
                ))}
              </select>
            )}

            {(selectedBrand !== 'all' || selectedSocket !== 'all' || globalSearch) && (
              <button
                onClick={() => {
                  setSelectedBrand('all');
                  setSelectedSocket('all');
                  setGlobalSearch('');
                }}
                className="text-[#FF0D25] hover:underline text-xs ml-auto"
              >
                Reset Filter
              </button>
            )}
          </div>

        </div>

        {/* Product Grid Results */}
        {filteredProducts.length === 0 ? (
          <div className="p-12 text-center bg-[#121212] border border-[#222222] rounded-2xl space-y-3">
            <p className="font-display font-bold text-lg text-white">Produk Tidak Ditemukan</p>
            <p className="text-xs text-gray-400">Tidak ada produk yang sesuai dengan kriteria filter pencarian Anda.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => {
              const isSoftware = product.tipe === 'software';

              return (
                <div
                  key={product.id}
                  className="bg-[#121212] border border-[#222222] hover:border-[#A6FE00] rounded-2xl p-4 transition-all duration-300 flex flex-col justify-between gap-4 group relative overflow-hidden shadow-xl"
                >
                  {/* Subtle Blueprint Grid overlay */}
                  <div className="absolute inset-0 bg-blueprint opacity-10 pointer-events-none"></div>

                  {/* Top Product Badge */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className={`px-2.5 py-0.5 rounded-full font-code text-[10px] font-bold border ${
                        isSoftware
                          ? 'bg-[#FF0D25]/10 border-[#FF0D25]/40 text-[#FF0D25]'
                          : 'bg-[#A6FE00]/10 border-[#A6FE00]/40 text-[#A6FE00]'
                      }`}>
                        {isSoftware ? 'DIGITAL LICENSE' : product.spesifikasi_json?.brand || 'HARDWARE'}
                      </span>

                      {/* Stock Tag */}
                      <span className="flex items-center gap-1 font-code text-[10px]">
                        {product.stok > 0 ? (
                          <>
                            <CheckCircle2 className="w-3 h-3 text-[#A6FE00]" />
                            <span className="text-[#A6FE00] font-bold">READY ({product.stok})</span>
                          </>
                        ) : (
                          <>
                            <Clock className="w-3 h-3 text-[#FF0D25]" />
                            <span className="text-[#FF0D25]">PRE-ORDER</span>
                          </>
                        )}
                      </span>
                    </div>

                    {/* Image Preview */}
                    <div className="aspect-video w-full rounded-xl bg-[#080808] border border-[#222222] p-2 flex items-center justify-center overflow-hidden mb-3 relative group-hover:border-gray-700 transition-colors">
                      <img
                        src={product.gambar}
                        alt={product.nama_produk}
                        className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                      />
                      {isSoftware && (
                        <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-[#080808]/90 border border-[#FF0D25] text-[#FF0D25] font-code text-[9px] flex items-center gap-1">
                          <Sparkles className="w-3 h-3" />
                          INSTANT DELIVERY
                        </div>
                      )}
                    </div>

                    {/* Title & Description */}
                    <h3 className="font-display font-bold text-sm text-white group-hover:text-[#A6FE00] transition-colors leading-snug line-clamp-2">
                      {product.nama_produk}
                    </h3>
                    
                    <p className="text-xs text-[#A0A0A0] mt-1 line-clamp-2 leading-relaxed">
                      {product.deskripsi}
                    </p>

                    {/* Spec tags */}
                    <div className="flex flex-wrap gap-1 mt-2 font-code text-[10px]">
                      {product.spesifikasi_json?.socket && (
                        <span className="px-1.5 py-0.5 rounded bg-[#080808] border border-[#222222] text-[#A6FE00]">
                          Socket: {product.spesifikasi_json.socket}
                        </span>
                      )}
                      {product.spesifikasi_json?.vram && (
                        <span className="px-1.5 py-0.5 rounded bg-[#080808] border border-[#222222] text-purple-400">
                          {product.spesifikasi_json.vram}
                        </span>
                      )}
                      {product.spesifikasi_json?.delivery_time && (
                        <span className="px-1.5 py-0.5 rounded bg-[#080808] border border-[#222222] text-[#FF0D25]">
                          {product.spesifikasi_json.delivery_time}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Price & Action Buttons */}
                  <div className="pt-3 border-t border-[#222222] space-y-2">
                    <div className="flex justify-between items-baseline">
                      <span className="text-[10px] text-gray-400 font-code">HARGA FIX</span>
                      <span className="font-code font-bold text-base text-[#A6FE00]">
                        Rp {product.harga.toLocaleString('id-ID')}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setSelectedProductDetail(product)}
                        className="py-2 px-2 rounded-xl bg-[#080808] hover:bg-[#1a1a1a] border border-[#222222] text-gray-300 hover:text-white font-display text-xs font-semibold transition-colors flex items-center justify-center gap-1"
                      >
                        <Info className="w-3.5 h-3.5" />
                        Spek Detail
                      </button>

                      <button
                        onClick={() => addToCart(product)}
                        className="py-2 px-2 rounded-xl bg-[#A6FE00] hover:bg-[#8ee000] text-black font-display text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        + Beli
                      </button>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
};
