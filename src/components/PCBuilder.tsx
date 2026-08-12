import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Product, ComponentCategoryKey } from '../types';
import {
  Cpu,
  Layers,
  Monitor,
  HardDrive,
  Zap,
  Box,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  ShoppingBag,
  Share2,
  Check,
  Plus,
  Trash2,
  ExternalLink
} from 'lucide-react';

interface StepConfig {
  key: ComponentCategoryKey;
  categoryId: number;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
}

const STEPS: StepConfig[] = [
  { key: 'cpu', categoryId: 1, label: 'Processor (CPU)', icon: Cpu, description: 'Otak utama sistem komputasi' },
  { key: 'motherboard', categoryId: 2, label: 'Motherboard', icon: Layers, description: 'Papan sirkuit & socket utama' },
  { key: 'gpu', categoryId: 3, label: 'Graphics Card (GPU)', icon: Monitor, description: 'Pengolah grafis & FPS gaming' },
  { key: 'ram', categoryId: 4, label: 'Memory (RAM)', icon: HardDrive, description: 'Memori kerja kecepatan tinggi' },
  { key: 'psu', categoryId: 5, label: 'Power Supply (PSU)', icon: Zap, description: 'Penyokong daya listrik sistem' },
  { key: 'storage', categoryId: 6, label: 'Storage (SSD/HDD)', icon: HardDrive, description: 'Penyimpanan data & OS Windows' },
  { key: 'casing', categoryId: 7, label: 'PC Case (Casing)', icon: Box, description: 'Rumah chassis & sistem pendingin' },
];

export const PCBuilder: React.FC = () => {
  const {
    products,
    customBuild,
    selectBuildComponent,
    clearBuild,
    addBuildToCart,
    addToast
  } = useApp();

  const [activeStepKey, setActiveStepKey] = useState<ComponentCategoryKey>('cpu');
  const [copiedSummary, setCopiedSummary] = useState(false);

  // Filter products for the active step category
  const activeStepConfig = STEPS.find((s) => s.key === activeStepKey)!;
  const availableProducts = products.filter((p) => p.category_id === activeStepConfig.categoryId);

  // Total Price Calculation
  const selectedComponents = Object.values(customBuild).filter(Boolean) as Product[];
  const totalPrice = selectedComponents.reduce((sum, item) => sum + item.harga, 0);

  // Wattage Calculation
  const estimatedWattage = selectedComponents.reduce((sum, item) => {
    return sum + (item.spesifikasi_json?.wattage || 0);
  }, 0);

  const selectedPSU = customBuild.psu;
  const psuWattage = selectedPSU?.spesifikasi_json?.wattage || 0;

  // Socket Compatibility Check
  const cpuSocket = customBuild.cpu?.spesifikasi_json?.socket;
  const mbSocket = customBuild.motherboard?.spesifikasi_json?.socket;

  let isSocketMatch = true;
  if (cpuSocket && mbSocket) {
    isSocketMatch = cpuSocket === mbSocket;
  }

  // PSU Wattage Check
  let isPsuSufficient = true;
  if (psuWattage > 0) {
    isPsuSufficient = psuWattage >= estimatedWattage + 100; // 100W headroom safety
  }

  // Build Summary Text Generator
  const generateBuildSummaryText = () => {
    let text = `🚀 JOVTECH - CUSTOM PC BUILD SPECIFICATION\n`;
    text += `----------------------------------------\n`;
    STEPS.forEach((s) => {
      const p = customBuild[s.key];
      text += `${s.label}: ${p ? p.nama_produk + ' - Rp ' + p.harga.toLocaleString('id-ID') : 'Belum Dipilih'}\n`;
    });
    text += `----------------------------------------\n`;
    text += `ESTIMASI DAYA: ${estimatedWattage} Watt\n`;
    text += `STATUS SOCKET: ${cpuSocket && mbSocket ? (isSocketMatch ? 'MATCH (' + cpuSocket + ')' : 'MISMATCH WARNING') : 'N/A'}\n`;
    text += `TOTAL ESTIMASI: Rp ${totalPrice.toLocaleString('id-ID')}\n`;
    text += `Rakit & Beli di: https://jovtech.id/builder\n`;
    return text;
  };

  const handleCopySummary = () => {
    const summary = generateBuildSummaryText();
    navigator.clipboard.writeText(summary);
    setCopiedSummary(true);
    addToast('success', 'Ringkasan Disalin', 'Rincian spesifikasi rakitan telah disalin ke clipboard.');
    setTimeout(() => setCopiedSummary(false), 2500);
  };

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent(generateBuildSummaryText());
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <div className="py-8 bg-[#080808] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header Title Banner */}
        <div className="p-6 bg-[#121212] border border-[#222222] rounded-2xl relative overflow-hidden flex flex-wrap items-center justify-between gap-4">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blueprint opacity-30 pointer-events-none"></div>
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#222222] text-xs font-code text-[#A6FE00] mb-2">
              <Zap className="w-3.5 h-3.5 text-[#A6FE00]" />
              INTERACTIVE PC BUILD ENGINE
            </div>
            <h2 className="font-syne font-extrabold text-2xl sm:text-3xl text-white">
              CUSTOM PC <span className="text-[#A6FE00]">BUILDER</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#A0A0A0] mt-1 font-sans">
              Pilih komponen impian Anda. Sistem kami melakukan validasi socket CPU-Motherboard dan kalkulasi Watt PSU secara otomatis.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={clearBuild}
              className="px-4 py-2 rounded-xl bg-[#080808] hover:bg-red-900/30 border border-gray-800 hover:border-[#FF0D25] text-gray-300 hover:text-[#FF0D25] text-xs font-display font-semibold transition-colors flex items-center gap-2"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Rakitan
            </button>
          </div>
        </div>

        {/* Compatibility & Wattage Status Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-code text-xs">
          {/* Socket Match Indicator */}
          <div className={`p-4 rounded-xl border flex items-center gap-3 ${
            !cpuSocket || !mbSocket
              ? 'bg-[#121212] border-[#222222] text-gray-400'
              : isSocketMatch
              ? 'bg-[#A6FE00]/10 border-[#A6FE00] text-[#A6FE00]'
              : 'bg-[#FF0D25]/10 border-[#FF0D25] text-[#FF0D25]'
          }`}>
            <div className="p-2 rounded-lg bg-[#080808]">
              {!cpuSocket || !mbSocket ? (
                <Cpu className="w-5 h-5 text-gray-400" />
              ) : isSocketMatch ? (
                <CheckCircle2 className="w-5 h-5 text-[#A6FE00]" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-[#FF0D25]" />
              )}
            </div>
            <div>
              <p className="font-bold text-white uppercase font-display text-sm">VALIDASI SOCKET CPU-MB</p>
              <p className="text-[11px] mt-0.5">
                {!cpuSocket || !mbSocket
                  ? 'Pilih CPU & Motherboard untuk cek kecocokan.'
                  : isSocketMatch
                  ? `KOMPATIBEL: Socket ${cpuSocket} COCOK!`
                  : `PERINGATAN! CPU (${cpuSocket}) vs MB (${mbSocket}) TIDAK COCOK!`}
              </p>
            </div>
          </div>

          {/* Wattage Gauge Indicator */}
          <div className={`p-4 rounded-xl border flex items-center gap-3 ${
            psuWattage === 0
              ? 'bg-[#121212] border-[#222222] text-gray-300'
              : isPsuSufficient
              ? 'bg-[#121212] border-[#A6FE00] text-[#A6FE00]'
              : 'bg-[#FF0D25]/10 border-[#FF0D25] text-[#FF0D25]'
          }`}>
            <div className="p-2 rounded-lg bg-[#080808]">
              <Zap className={`w-5 h-5 ${psuWattage > 0 && !isPsuSufficient ? 'text-[#FF0D25]' : 'text-[#A6FE00]'}`} />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-center">
                <p className="font-bold text-white uppercase font-display text-sm">ESTIMASI KONSUMSI DAYA</p>
                <span className="font-bold text-sm text-[#A6FE00]">{estimatedWattage} Watt</span>
              </div>
              <p className="text-[11px] text-gray-400 mt-0.5">
                {psuWattage > 0
                  ? `PSU Dipilih: ${psuWattage}W (${isPsuSufficient ? 'Cukup & Aman' : 'KURANG/OVERLOAD!'})`
                  : `Rekomendasi PSU: Min. ${estimatedWattage + 150} Watt`}
              </p>
            </div>
          </div>

          {/* Total Price Tag */}
          <div className="p-4 bg-[#121212] border border-[#222222] rounded-xl flex items-center justify-between">
            <div>
              <p className="text-[10px] text-gray-400 uppercase">ESTIMASI TOTAL HARGA</p>
              <p className="font-code font-bold text-xl text-[#A6FE00]">
                Rp {totalPrice.toLocaleString('id-ID')}
              </p>
            </div>
            <button
              onClick={addBuildToCart}
              disabled={selectedComponents.length === 0}
              className="px-4 py-2.5 rounded-xl bg-[#A6FE00] hover:bg-[#8ee000] text-black font-display font-bold text-xs transition-all shadow-md glow-lime disabled:opacity-40 disabled:pointer-events-none flex items-center gap-1.5"
            >
              <ShoppingBag className="w-4 h-4" />
              Beli Rakitan Ini
            </button>
          </div>
        </div>

        {/* Main Builder Grid Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Step Navigation Tabs */}
          <div className="lg:col-span-4 bg-[#121212] border border-[#222222] rounded-2xl p-4 space-y-2">
            <h3 className="font-display font-bold text-sm text-gray-400 px-3 uppercase tracking-wider mb-2">
              LANGKAH KOMPONEN ({selectedComponents.length}/7)
            </h3>

            {STEPS.map((step, idx) => {
              const IconComp = step.icon;
              const selectedItem = customBuild[step.key];
              const isActive = activeStepKey === step.key;

              return (
                <button
                  key={step.key}
                  onClick={() => setActiveStepKey(step.key)}
                  className={`w-full p-3.5 rounded-xl border transition-all text-left flex items-center justify-between gap-3 group ${
                    isActive
                      ? 'bg-[#080808] border-[#A6FE00] shadow-md'
                      : 'bg-[#121212] border-[#222222] hover:border-gray-700'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`p-2 rounded-lg border transition-colors ${
                      selectedItem
                        ? 'bg-[#A6FE00]/10 border-[#A6FE00] text-[#A6FE00]'
                        : isActive
                        ? 'bg-[#222222] border-gray-600 text-white'
                        : 'bg-[#080808] border-[#222222] text-gray-500'
                    }`}>
                      <IconComp className="w-4 h-4" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className={`font-display text-xs font-bold truncate ${isActive ? 'text-[#A6FE00]' : 'text-white'}`}>
                        {idx + 1}. {step.label}
                      </p>
                      <p className="text-[11px] text-[#A0A0A0] truncate">
                        {selectedItem ? selectedItem.nama_produk : step.description}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 font-code text-right">
                    {selectedItem ? (
                      <span className="text-[11px] font-bold text-[#A6FE00] block">
                        Rp {(selectedItem.harga / 1000).toLocaleString('id-ID')}k
                      </span>
                    ) : (
                      <span className="text-[10px] text-gray-500 block">PILIH</span>
                    )}
                  </div>
                </button>
              );
            })}

            {/* Quick Export Actions */}
            <div className="pt-4 border-t border-[#222222] space-y-2">
              <button
                onClick={handleCopySummary}
                className="w-full py-2.5 rounded-xl bg-[#222222] hover:bg-gray-800 text-white text-xs font-display font-semibold transition-colors flex items-center justify-center gap-2"
              >
                {copiedSummary ? <Check className="w-4 h-4 text-[#A6FE00]" /> : <Share2 className="w-4 h-4" />}
                {copiedSummary ? 'Ringkasan Teks Disalin!' : 'Salin Ringkasan Text'}
              </button>

              <button
                onClick={handleShareWhatsApp}
                className="w-full py-2.5 rounded-xl bg-[#A6FE00]/10 hover:bg-[#A6FE00]/20 border border-[#A6FE00]/40 text-[#A6FE00] text-xs font-display font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <ExternalLink className="w-4 h-4" />
                Konsultasi WhatsApp Rakitan
              </button>
            </div>
          </div>

          {/* Right Column: Active Category Product Selection Area */}
          <div className="lg:col-span-8 space-y-4">
            {/* Active Step Selector Banner */}
            <div className="p-4 bg-[#121212] border border-[#222222] rounded-xl flex items-center justify-between">
              <div>
                <h3 className="font-display font-bold text-base text-white flex items-center gap-2">
                  <activeStepConfig.icon className="w-5 h-5 text-[#A6FE00]" />
                  Pilihan {activeStepConfig.label}
                </h3>
                <p className="text-xs text-gray-400 mt-0.5">{activeStepConfig.description}</p>
              </div>

              {customBuild[activeStepKey] && (
                <button
                  onClick={() => selectBuildComponent(activeStepKey, undefined)}
                  className="px-3 py-1.5 rounded-lg bg-red-950/40 border border-red-800 text-[#FF0D25] text-xs font-display flex items-center gap-1.5 hover:bg-red-900/60 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Hapus Pilihan Ini
                </button>
              )}
            </div>

            {/* Product Grid Cards for Step */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {availableProducts.map((product) => {
                const isSelected = customBuild[activeStepKey]?.id === product.id;
                const isSocketAlert =
                  activeStepKey === 'motherboard' &&
                  cpuSocket &&
                  product.spesifikasi_json?.socket !== cpuSocket;

                return (
                  <div
                    key={product.id}
                    className={`p-4 bg-[#121212] border rounded-2xl transition-all flex flex-col justify-between gap-4 relative overflow-hidden group ${
                      isSelected
                        ? 'border-[#A6FE00] shadow-lg glow-lime bg-[#A6FE00]/5'
                        : isSocketAlert
                        ? 'border-amber-500/40 opacity-75'
                        : 'border-[#222222] hover:border-gray-600'
                    }`}
                  >
                    {isSocketAlert && (
                      <span className="absolute top-2 right-2 px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 font-code text-[10px] border border-amber-500/40">
                        Beda Socket ({product.spesifikasi_json?.socket})
                      </span>
                    )}

                    <div className="flex items-start gap-3">
                      <div className="w-16 h-16 rounded-xl bg-[#080808] border border-[#222222] p-1.5 shrink-0 overflow-hidden">
                        <img
                          src={product.gambar}
                          alt={product.nama_produk}
                          className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h4 className="font-display font-bold text-xs text-white line-clamp-2 leading-snug">
                          {product.nama_produk}
                        </h4>
                        
                        <div className="flex flex-wrap gap-1.5 mt-2 font-code text-[10px]">
                          {product.spesifikasi_json?.socket && (
                            <span className="px-1.5 py-0.5 rounded bg-[#222222] text-[#A6FE00]">
                              {product.spesifikasi_json.socket}
                            </span>
                          )}
                          {product.spesifikasi_json?.wattage !== undefined && (
                            <span className="px-1.5 py-0.5 rounded bg-[#222222] text-cyan-400">
                              {product.spesifikasi_json.wattage}W
                            </span>
                          )}
                          {product.spesifikasi_json?.vram && (
                            <span className="px-1.5 py-0.5 rounded bg-[#222222] text-purple-400">
                              {product.spesifikasi_json.vram}
                            </span>
                          )}
                          {product.spesifikasi_json?.capacity && (
                            <span className="px-1.5 py-0.5 rounded bg-[#222222] text-pink-400">
                              {product.spesifikasi_json.capacity}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#222222] flex items-center justify-between">
                      <div>
                        <p className="text-[10px] text-gray-400 font-code">HARGA</p>
                        <p className="font-code font-bold text-sm text-[#A6FE00]">
                          Rp {product.harga.toLocaleString('id-ID')}
                        </p>
                      </div>

                      <button
                        onClick={() => selectBuildComponent(activeStepKey, product)}
                        className={`px-3 py-1.5 rounded-xl font-display font-bold text-xs transition-all flex items-center gap-1.5 ${
                          isSelected
                            ? 'bg-[#A6FE00] text-black shadow-md'
                            : 'bg-[#222222] hover:bg-[#A6FE00] hover:text-black text-white'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            Terpilih
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            Pilih Ini
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
