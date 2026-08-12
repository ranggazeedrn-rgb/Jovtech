import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Order } from '../types';
import {
  Search,
  Truck,
  Package,
  ShieldCheck,
  CheckCircle2,
  Clock,
  KeyRound,
  Copy,
  Check,
  ArrowRight,
  Printer,
  RefreshCw,
  MapPin,
  FileText,
  AlertCircle,
  ExternalLink,
  ChevronRight,
  Zap,
  Box,
  Calendar,
  Layers,
  ArrowUpRight
} from 'lucide-react';

export const OrderTracking: React.FC = () => {
  const {
    orders,
    trackingSearchQuery,
    setTrackingSearchQuery,
    setActiveView,
    advanceOrderTrackingStep,
    addToast
  } = useApp();

  const [inputCode, setInputCode] = useState(trackingSearchQuery || '');
  const [copiedResi, setCopiedResi] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);

  // Find order matching search input (case insensitive match on no_transaksi or ID)
  const matchedOrder = orders.find(
    (o) =>
      o.no_transaksi.toLowerCase() === trackingSearchQuery.trim().toLowerCase() ||
      o.id.toString() === trackingSearchQuery.trim()
  );

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCode.trim()) {
      addToast('warning', 'Kode Kosong', 'Masukkan nomor pesanan atau ID transaksi.');
      return;
    }
    setTrackingSearchQuery(inputCode.trim());
  };

  const handleCopyResi = (resi: string) => {
    navigator.clipboard.writeText(resi);
    setCopiedResi(true);
    addToast('success', 'No. Resi Disalin', `Nomor resi ${resi} tersimpan di clipboard.`);
    setTimeout(() => setCopiedResi(false), 2000);
  };

  const handleCopyLicenseKey = (key: string) => {
    navigator.clipboard.writeText(key);
    setCopiedKey(key);
    addToast('success', 'Serial Key Disalin', `Kunci lisensi ${key} tersimpan di clipboard.`);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  // Hardware tracking stages
  const hardwareSteps = [
    { label: 'Pending', statusName: 'Pesanan Diterima', desc: 'Pembayaran Lunas', icon: CheckCircle2 },
    { label: 'Processing', statusName: 'QC & Socket Test', desc: 'JovTech Tech Lab', icon: Zap },
    { label: 'Shipped', statusName: 'Packing Kayu & Box', desc: 'Warehouse Tangsel', icon: Package },
    { label: 'In Transit', statusName: 'Dalam Pengiriman', desc: 'Kurir Kargo Express', icon: Truck },
    { label: 'Delivered', statusName: 'Tiba di Tujuan', desc: 'Diterima Pelanggan', icon: MapPin }
  ];

  // Software tracking stages
  const softwareSteps = [
    { label: 'Pending', statusName: 'Pembayaran Verified', desc: 'Lunas Instant', icon: CheckCircle2 },
    { label: 'Processing', statusName: 'Alokasi Serial Key', desc: 'Vault Engine', icon: RefreshCw },
    { label: 'Delivered', statusName: 'Lisensi Digital Unlocked', desc: 'Siap Digunakan', icon: KeyRound }
  ];

  // Helper function to calculate estimated delivery date based on simulated status stage
  const calculateEstimatedDeliveryDate = (order: Order) => {
    const isSoftwareOnly = order.items.every((i) => i.tipe === 'software');
    if (isSoftwareOnly) {
      return {
        formattedDate: 'Instan (Selesai dalam < 10 detik)',
        daysLeft: 0,
        badgeText: 'VAULT INSTANT'
      };
    }

    const currentStep = order.current_step_index ?? 1;

    switch (currentStep) {
      case 0: // Pending
        return {
          formattedDate: '17 Agt 2026 (5 Hari Kerja)',
          daysLeft: 5,
          badgeText: 'ESTIMASI 5 HARI'
        };
      case 1: // Processing / QC
        return {
          formattedDate: '15 Agt 2026 (3-4 Hari Kerja)',
          daysLeft: 3,
          badgeText: 'ESTIMASI 3-4 HARI'
        };
      case 2: // Shipped / Wood Packing
        return {
          formattedDate: '14 Agt 2026 (2 Hari Kerja)',
          daysLeft: 2,
          badgeText: 'ESTIMASI 2 HARI'
        };
      case 3: // Out for delivery / In Transit
        return {
          formattedDate: '13 Agt 2026 (Esok Hari)',
          daysLeft: 1,
          badgeText: 'TIBA ESOK HARI'
        };
      case 4: // Delivered
      default:
        return {
          formattedDate: '12 Agt 2026 (Paket Telah Tiba)',
          daysLeft: 0,
          badgeText: 'SAMPALI DENGAN AMAN'
        };
    }
  };

  return (
    <div className="py-8 bg-[#080808] min-h-screen text-white font-sans relative overflow-hidden">
      
      {/* Background Animated Scrolling Grid Overlay */}
      <div className="absolute inset-0 bg-animated-grid opacity-30 pointer-events-none"></div>
      <div className="absolute inset-0 bg-animated-grid-glow opacity-15 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 relative z-10">
        
        {/* Banner Header */}
        <div className="p-8 bg-[#121212]/90 border border-cyan-500/40 rounded-3xl relative overflow-hidden flex flex-wrap items-center justify-between gap-6 shadow-2xl backdrop-blur-xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-blueprint opacity-20 pointer-events-none"></div>
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1e2a38] border border-cyan-500/30 text-cyan-400 text-xs font-code">
              <Truck className="w-4 h-4 text-cyan-400" />
              LIVE DISPATCH &amp; LICENSE TRACKER SYSTEM
            </div>
            <h2 className="font-syne font-extrabold text-2xl sm:text-4xl text-white tracking-tight leading-tight">
              PELACAKAN PESANAN <span className="text-cyan-400">&amp; STATUS LOGISTIK</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#A0A0A0] leading-relaxed font-sans">
              Pantau status pengiriman kargo hardware PC custom dan klaim lisensi software digital Anda secara *real-time* dengan perhitungan estimasi tanggal tiba yang presisi.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveView('vault')}
              className="px-5 py-3 rounded-2xl bg-[#222222] hover:bg-[#333333] text-gray-200 text-xs font-code font-bold transition-all flex items-center gap-2 border border-[#333333] hover:border-cyan-500/50"
            >
              <KeyRound className="w-4 h-4 text-[#FF0D25]" />
              Buka Vault Saya
            </button>
          </div>
        </div>

        {/* SECTION 1: SEARCH & QUICK DEMO SELECTOR */}
        <div className="p-8 bg-[#121212]/90 border border-[#222222] rounded-3xl space-y-6 shadow-xl backdrop-blur-lg">
          <form onSubmit={handleSearchSubmit} className="space-y-3">
            <label className="block text-xs font-code text-gray-300 font-bold uppercase tracking-wider">
              CARI KODE TRANSAKSI ATAU ORDER ID:
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400" />
                <input
                  type="text"
                  placeholder="Masukkan Nomor Transaksi (Contoh: JOV-20260811-002)..."
                  value={inputCode}
                  onChange={(e) => setInputCode(e.target.value)}
                  className="w-full bg-[#080808] border border-[#333333] focus:border-cyan-400 rounded-2xl pl-12 pr-4 py-4 text-sm sm:text-base text-white placeholder-gray-500 focus:outline-none font-code tracking-wider uppercase transition-colors shadow-inner"
                />
              </div>

              <button
                type="submit"
                className="px-8 py-4 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-black font-display font-bold text-sm shadow-md glow-cyan transition-all flex items-center justify-center gap-2 shrink-0 cursor-pointer"
              >
                <Search className="w-5 h-5" />
                Lacak Resi Pesanan
              </button>
            </div>
          </form>

          {/* Quick Demo Selector Chips */}
          <div className="pt-2 flex flex-wrap items-center gap-2 font-code text-xs">
            <span className="text-gray-500 text-[11px] font-bold">PINDAH CEPAT DEMO:</span>
            {orders.map((o) => (
              <button
                key={o.id}
                onClick={() => {
                  setInputCode(o.no_transaksi);
                  setTrackingSearchQuery(o.no_transaksi);
                }}
                className={`px-3.5 py-1.5 rounded-xl border text-[11px] transition-all flex items-center gap-2 cursor-pointer ${
                  trackingSearchQuery === o.no_transaksi
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 font-bold glow-cyan'
                    : 'bg-[#080808] border-[#222222] text-gray-400 hover:text-white hover:border-gray-600'
                }`}
              >
                <span>{o.no_transaksi}</span>
                <span className="text-[10px] opacity-70">
                  ({o.items.some((i) => i.tipe === 'hardware') ? 'Hardware' : 'Digital'})
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* SECTION 2: LIST OF RECENT ORDERS FOR LOGGED-IN USERS */}
        <div className="p-8 bg-[#121212]/90 border border-[#222222] rounded-3xl space-y-6 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-[#222222]">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[#A6FE00]/10 border border-[#A6FE00]/30 rounded-2xl text-[#A6FE00]">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-syne font-bold text-xl text-white">
                  DAFTAR PESANAN TERBARU ANDA
                </h3>
                <p className="text-xs text-gray-400 font-code">
                  PILIH PESANAN DI BAWAH UNTUK MEMBUKA DETAIL STATUS &amp; REKAPITULASI PELACAKAN
                </p>
              </div>
            </div>

            <span className="px-3 py-1 bg-[#1F1F1F] border border-[#333333] rounded-full text-xs font-code text-gray-300">
              Total {orders.length} Pesanan Terdaftar
            </span>
          </div>

          {/* Grid of User Recent Order Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {orders.map((ord) => {
              const isSelected = trackingSearchQuery === ord.no_transaksi;
              const isHardware = ord.items.some((i) => i.tipe === 'hardware');
              const est = calculateEstimatedDeliveryDate(ord);
              const stepIdx = ord.current_step_index ?? 1;

              return (
                <div
                  key={ord.id}
                  onClick={() => {
                    setInputCode(ord.no_transaksi);
                    setTrackingSearchQuery(ord.no_transaksi);
                  }}
                  className={`p-6 rounded-2xl border transition-all cursor-pointer space-y-4 relative group ${
                    isSelected
                      ? 'bg-[#181818] border-cyan-400 shadow-xl glow-cyan ring-1 ring-cyan-400/50'
                      : 'bg-[#080808] border-[#222222] hover:border-gray-600 hover:bg-[#121212]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-code text-xs font-extrabold text-white bg-[#1E1E1E] px-2.5 py-1 rounded-lg border border-[#333333] group-hover:border-cyan-400/50 transition-colors">
                      #{ord.no_transaksi}
                    </span>

                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold font-code uppercase ${
                      ord.status_pembayaran === 'paid'
                        ? 'bg-[#A6FE00]/20 text-[#A6FE00] border border-[#A6FE00]/40'
                        : 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                    }`}>
                      {ord.status_pembayaran}
                    </span>
                  </div>

                  {/* Customer & Item info */}
                  <div>
                    <h4 className="font-display font-bold text-sm text-white group-hover:text-cyan-400 transition-colors">
                      {ord.customer_name}
                    </h4>
                    <p className="text-xs text-gray-400 font-code truncate mt-0.5">
                      {ord.items.map((i) => i.product_name).join(', ')}
                    </p>
                  </div>

                  {/* Mini Progress Bar Line */}
                  <div className="space-y-1.5 pt-1">
                    <div className="flex justify-between items-center text-[10px] font-code">
                      <span className="text-gray-400">Tahap Progress:</span>
                      <span className="text-cyan-400 font-bold">
                        {isHardware
                          ? hardwareSteps[stepIdx]?.label || 'Pending'
                          : softwareSteps[stepIdx]?.label || 'Delivered'}
                      </span>
                    </div>

                    <div className="w-full h-1.5 bg-[#1F1F1F] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-cyan-400 transition-all duration-500 rounded-full"
                        style={{
                          width: isHardware
                            ? `${((stepIdx + 1) / 5) * 100}%`
                            : `${((stepIdx + 1) / 3) * 100}%`
                        }}
                      ></div>
                    </div>
                  </div>

                  {/* Estimated Delivery Date Chip */}
                  <div className="pt-2 border-t border-[#1F1F1F] flex items-center justify-between text-xs font-code">
                    <div className="flex items-center gap-1.5 text-gray-300">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      <span className="text-[11px] font-semibold">{est.formattedDate}</span>
                    </div>

                    <div className="text-cyan-400 group-hover:translate-x-1 transition-transform">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SECTION 3: ACTIVE TRACKING DETAILS & VISUAL STEP-BY-STEP PROGRESS BAR */}
        {!matchedOrder ? (
          /* NOT FOUND STATE */
          <div className="p-12 text-center bg-[#121212] border border-[#222222] rounded-3xl space-y-4">
            <AlertCircle className="w-12 h-12 text-amber-500 mx-auto" />
            <h3 className="font-syne font-bold text-lg text-white">Nomor Transaksi Tidak Ditemukan</h3>
            <p className="text-xs text-gray-400 max-w-md mx-auto">
              Tidak ada data pengiriman dengan kode <span className="text-amber-400 font-code font-bold">{trackingSearchQuery}</span>. Pastikan nomor transaksi sudah benar atau pilih dari daftar pesanan di atas.
            </p>
          </div>
        ) : (
          /* FOUND ORDER DETAILS & TIMELINE */
          <div className="space-y-8">
            
            {/* Top Order Overview Banner */}
            <div className="p-8 bg-[#121212] border border-[#222222] rounded-3xl space-y-6 relative overflow-hidden shadow-xl">
              <div className="flex flex-wrap justify-between items-start gap-4 pb-6 border-b border-[#222222]">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-code text-sm px-3 py-1 rounded-xl bg-[#222222] text-white font-extrabold border border-[#333333]">
                      TRANSAKSI #{matchedOrder.no_transaksi}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold font-code uppercase ${
                      matchedOrder.status_pembayaran === 'paid'
                        ? 'bg-[#A6FE00]/20 text-[#A6FE00] border border-[#A6FE00]/40'
                        : 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                    }`}>
                      {matchedOrder.status_pembayaran}
                    </span>
                  </div>

                  <h3 className="font-syne font-bold text-2xl text-white mt-3">
                    Pemesan: {matchedOrder.customer_name}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 font-code mt-1">
                    Email: {matchedOrder.customer_email} • Tgl Transaksi: {matchedOrder.created_at}
                  </p>
                </div>

                <div className="text-left sm:text-right font-code space-y-1">
                  <span className="text-xs text-gray-400 block">TOTAL PEMBAYARAN LUNAS</span>
                  <p className="text-3xl font-extrabold text-[#A6FE00]">
                    Rp {matchedOrder.total_bayar.toLocaleString('id-ID')}
                  </p>
                  <button
                    onClick={() => setShowInvoiceModal(true)}
                    className="inline-flex items-center gap-1.5 text-xs text-cyan-400 hover:underline mt-1 font-bold cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    Cetak Nota Invoice PDF
                  </button>
                </div>
              </div>

              {/* Courier & Estimated Delivery Bar */}
              {(() => {
                const calculatedEst = calculateEstimatedDeliveryDate(matchedOrder);
                return (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-code text-xs pt-2">
                    <div className="p-4 bg-[#080808] border border-[#222222] rounded-2xl space-y-1">
                      <span className="text-gray-500 text-[10px] block font-bold uppercase">EKSPEDISI LOGISTIK</span>
                      <p className="text-white font-bold flex items-center gap-2 truncate text-sm">
                        <Truck className="w-4 h-4 text-cyan-400 shrink-0" />
                        {matchedOrder.courier_name || 'JNE Express Cargo'}
                      </p>
                    </div>

                    <div className="p-4 bg-[#080808] border border-[#222222] rounded-2xl space-y-1">
                      <span className="text-gray-500 text-[10px] block font-bold uppercase">NOMOR RESI AIRWAY BILL</span>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[#A6FE00] font-bold text-sm tracking-wider truncate">
                          {matchedOrder.resi_number || 'PENDING-DISPATCH'}
                        </span>
                        {matchedOrder.resi_number && (
                          <button
                            onClick={() => handleCopyResi(matchedOrder.resi_number!)}
                            className="px-2.5 py-1 bg-[#222222] hover:bg-[#333333] text-gray-200 rounded-lg text-xs font-bold transition-colors flex items-center gap-1 shrink-0 cursor-pointer"
                          >
                            {copiedResi ? <Check className="w-3.5 h-3.5 text-[#A6FE00]" /> : <Copy className="w-3.5 h-3.5" />}
                            {copiedResi ? 'Disalin' : 'Salin'}
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="p-4 bg-[#080808] border border-cyan-500/30 rounded-2xl space-y-1 bg-cyan-950/10">
                      <span className="text-cyan-400 text-[10px] block font-bold uppercase">ESTIMASI TANGGAL TIBA (DILAKUKAN RE-KALKULASI)</span>
                      <p className="text-cyan-300 font-extrabold text-sm flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-cyan-400 shrink-0" />
                        {calculatedEst.formattedDate}
                      </p>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* VISUAL STEP-BY-STEP PROGRESS BAR SECTION */}
            <div className="p-8 bg-[#121212] border border-[#222222] rounded-3xl space-y-8 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h4 className="font-syne font-bold text-xl text-white flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-cyan-400" />
                    STATUS PROGRESS TAHAPAN PENGIRIMAN
                  </h4>
                  <p className="text-xs text-gray-400 font-code mt-0.5">
                    VISUAL PROGRESS BAR :: PENDING $\rightarrow$ PROCESSING $\rightarrow$ SHIPPED $\rightarrow$ IN TRANSIT $\rightarrow$ DELIVERED
                  </p>
                </div>

                <button
                  onClick={() => advanceOrderTrackingStep(matchedOrder.id)}
                  className="px-4 py-2.5 rounded-xl bg-[#222222] hover:bg-cyan-500 hover:text-black text-cyan-400 text-xs font-code font-bold transition-all flex items-center gap-2 border border-cyan-500/30 cursor-pointer shadow-md"
                >
                  <RefreshCw className="w-4 h-4" />
                  Simulasi Status Step (+1)
                </button>
              </div>

              {/* Progress Line Bar Container */}
              {matchedOrder.items.some((i) => i.tipe === 'hardware') ? (
                /* Hardware 5-Stage Visual Progress Bar */
                <div className="space-y-8 pt-2">
                  
                  {/* Connected Horizontal Line & Node Stepper */}
                  <div className="relative px-4">
                    {/* Background Progress Line */}
                    <div className="absolute left-8 right-8 top-5 h-1.5 bg-[#1F1F1F] rounded-full -z-0"></div>

                    {/* Active Filled Progress Line */}
                    <div
                      className="absolute left-8 h-1.5 bg-gradient-to-r from-cyan-500 via-[#A6FE00] to-emerald-400 rounded-full transition-all duration-700 -z-0"
                      style={{
                        width: `${((matchedOrder.current_step_index ?? 1) / (hardwareSteps.length - 1)) * 88}%`
                      }}
                    ></div>

                    {/* Nodes */}
                    <div className="grid grid-cols-5 gap-2 relative z-10">
                      {hardwareSteps.map((step, idx) => {
                        const currStepIndex = matchedOrder.current_step_index ?? 1;
                        const isCompleted = idx < currStepIndex;
                        const isCurrent = idx === currStepIndex;
                        const StepIcon = step.icon;

                        return (
                          <div key={idx} className="flex flex-col items-center text-center space-y-3">
                            <div
                              className={`w-12 h-12 rounded-2xl flex items-center justify-center font-code transition-all shadow-lg ${
                                isCurrent
                                  ? 'bg-cyan-500 text-black border-2 border-cyan-300 glow-cyan scale-110'
                                  : isCompleted
                                  ? 'bg-[#A6FE00] text-black border border-[#A6FE00]'
                                  : 'bg-[#080808] text-gray-600 border border-[#222222]'
                              }`}
                            >
                              <StepIcon className="w-6 h-6" />
                            </div>

                            <div className="space-y-0.5">
                              <span className="text-[10px] font-code uppercase text-gray-500 block font-bold">
                                {step.label}
                              </span>
                              <p
                                className={`font-display text-xs sm:text-sm font-extrabold leading-tight ${
                                  isCurrent
                                    ? 'text-cyan-400'
                                    : isCompleted
                                    ? 'text-white'
                                    : 'text-gray-500'
                                }`}
                              >
                                {step.statusName}
                              </p>
                              <p className="text-[11px] text-gray-400 font-code hidden sm:block">
                                {step.desc}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Summary Status Overview Card */}
                  <div className="p-5 bg-[#080808] border border-cyan-500/30 rounded-2xl flex flex-wrap items-center justify-between gap-4 font-code text-xs">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse"></div>
                      <div>
                        <span className="text-gray-400">Tahap Saat Ini: </span>
                        <strong className="text-cyan-300 text-sm">
                          {hardwareSteps[matchedOrder.current_step_index ?? 1]?.statusName}
                        </strong>
                      </div>
                    </div>

                    <div>
                      <span className="text-gray-400">Kalkulasi Estimasi Tiba: </span>
                      <strong className="text-[#A6FE00] text-sm">
                        {calculateEstimatedDeliveryDate(matchedOrder).formattedDate}
                      </strong>
                    </div>
                  </div>

                </div>
              ) : (
                /* Software 3-Stage Visual Progress Bar */
                <div className="space-y-8 pt-2">
                  <div className="relative px-4">
                    <div className="absolute left-12 right-12 top-5 h-1.5 bg-[#1F1F1F] rounded-full -z-0"></div>
                    <div
                      className="absolute left-12 h-1.5 bg-gradient-to-r from-red-500 to-[#A6FE00] rounded-full transition-all duration-700 -z-0"
                      style={{
                        width: `${((matchedOrder.current_step_index ?? 2) / (softwareSteps.length - 1)) * 75}%`
                      }}
                    ></div>

                    <div className="grid grid-cols-3 gap-2 relative z-10">
                      {softwareSteps.map((step, idx) => {
                        const currStepIndex = matchedOrder.current_step_index ?? 2;
                        const isCompleted = idx < currStepIndex;
                        const isCurrent = idx === currStepIndex;
                        const StepIcon = step.icon;

                        return (
                          <div key={idx} className="flex flex-col items-center text-center space-y-3">
                            <div
                              className={`w-12 h-12 rounded-2xl flex items-center justify-center font-code transition-all shadow-lg ${
                                isCurrent
                                  ? 'bg-[#FF0D25] text-white border-2 border-red-500 glow-red scale-110'
                                  : isCompleted
                                  ? 'bg-[#A6FE00] text-black border border-[#A6FE00]'
                                  : 'bg-[#080808] text-gray-600 border border-[#222222]'
                              }`}
                            >
                              <StepIcon className="w-6 h-6" />
                            </div>

                            <div className="space-y-0.5">
                              <span className="text-[10px] font-code uppercase text-gray-500 block font-bold">
                                {step.label}
                              </span>
                              <p
                                className={`font-display text-xs sm:text-sm font-extrabold leading-tight ${
                                  isCurrent
                                    ? 'text-[#FF0D25]'
                                    : isCompleted
                                    ? 'text-white'
                                    : 'text-gray-500'
                                }`}
                              >
                                {step.statusName}
                              </p>
                              <p className="text-[11px] text-gray-400 font-code hidden sm:block">
                                {step.desc}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* DIGITAL SOFTWARE LICENSE DIRECT ACCESS (if applicable) */}
            {matchedOrder.items.some((i) => i.assigned_license_key) && (
              <div className="p-8 bg-[#121212] border border-[#FF0D25]/40 rounded-3xl space-y-6 shadow-xl">
                <div className="flex items-center justify-between">
                  <h4 className="font-syne font-bold text-xl text-white flex items-center gap-2">
                    <KeyRound className="w-6 h-6 text-[#FF0D25]" />
                    KUNCI LISENSI DIGITAL VAULT TERSEDIA
                  </h4>
                  <span className="text-xs font-code text-[#A6FE00] px-3 py-1 bg-[#A6FE00]/10 border border-[#A6FE00]/30 rounded-full font-bold">
                    AUTO UNLOCKED
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {matchedOrder.items
                    .filter((i) => i.assigned_license_key)
                    .map((item, idx) => (
                      <div
                        key={idx}
                        className="p-6 bg-[#080808] border border-[#222222] hover:border-[#FF0D25]/50 rounded-2xl space-y-4 transition-all"
                      >
                        <p className="font-display font-bold text-sm text-white">
                          {item.product_name}
                        </p>

                        <div className="p-4 bg-[#121212] border border-[#222222] rounded-xl flex items-center justify-between gap-3 font-code">
                          <span className="text-sm sm:text-base font-extrabold text-[#A6FE00] tracking-wider truncate">
                            {item.assigned_license_key}
                          </span>

                          <button
                            onClick={() => handleCopyLicenseKey(item.assigned_license_key!)}
                            className="px-3.5 py-2 rounded-xl bg-[#222222] hover:bg-[#A6FE00] hover:text-black text-gray-200 text-xs font-bold transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer"
                          >
                            {copiedKey === item.assigned_license_key ? (
                              <>
                                <Check className="w-4 h-4 text-black" />
                                Disalin
                              </>
                            ) : (
                              <>
                                <Copy className="w-4 h-4" />
                                Copy Key
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* LIVE TRACKING LOGS & ITEMS TABLE */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Tracking History Logs */}
              <div className="p-8 bg-[#121212] border border-[#222222] rounded-3xl space-y-6 shadow-xl">
                <h4 className="font-syne font-bold text-lg text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-cyan-400" />
                  CATATAN JEJAK TRACKING (LOGS)
                </h4>

                <div className="space-y-4 font-code text-xs">
                  {matchedOrder.tracking_history && matchedOrder.tracking_history.length > 0 ? (
                    matchedOrder.tracking_history.map((log, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-[#080808] border border-[#222222] rounded-2xl space-y-1 relative pl-9"
                      >
                        <span className="w-3 h-3 rounded-full bg-cyan-400 absolute left-3.5 top-5 ring-4 ring-cyan-400/20"></span>
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-white text-sm">{log.status}</span>
                          <span className="text-[10px] text-gray-500">{log.timestamp}</span>
                        </div>
                        <p className="text-cyan-300 text-xs font-semibold">📍 {log.location}</p>
                        <p className="text-gray-400 text-xs leading-relaxed mt-1">{log.description}</p>
                      </div>
                    ))
                  ) : (
                    <div className="p-6 bg-[#080808] text-gray-500 text-center rounded-2xl">
                      Belum ada jejak catatan pengiriman.
                    </div>
                  )}
                </div>
              </div>

              {/* Items Summary Table */}
              <div className="p-8 bg-[#121212] border border-[#222222] rounded-3xl space-y-6 shadow-xl">
                <h4 className="font-syne font-bold text-lg text-white flex items-center gap-2">
                  <Package className="w-5 h-5 text-[#A6FE00]" />
                  RINCIAN ITEM DALAM PESANAN
                </h4>

                <div className="space-y-4 font-code text-xs">
                  {matchedOrder.items.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 bg-[#080808] border border-[#222222] rounded-2xl flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {item.gambar && (
                          <img
                            src={item.gambar}
                            alt=""
                            className="w-12 h-12 rounded-xl bg-[#121212] object-cover shrink-0 border border-[#222222]"
                          />
                        )}
                        <div className="min-w-0">
                          <p className="font-bold text-white text-sm truncate">{item.product_name}</p>
                          <p className="text-gray-400 text-xs mt-0.5">
                            {item.jumlah}x @ Rp {item.harga_satuan.toLocaleString('id-ID')}
                          </p>
                        </div>
                      </div>

                      <span className="font-bold text-[#A6FE00] text-sm shrink-0">
                        Rp {item.subtotal.toLocaleString('id-ID')}
                      </span>
                    </div>
                  ))}

                  {/* Pricing Breakdown */}
                  <div className="pt-4 border-t border-[#222222] space-y-2 text-gray-400 text-xs">
                    <div className="flex justify-between">
                      <span>Biaya Ongkos Kirim &amp; Ekspedisi:</span>
                      <span className="text-white font-bold">Rp {matchedOrder.ongkir.toLocaleString('id-ID')}</span>
                    </div>
                    {matchedOrder.packing_kayu && (
                      <div className="flex justify-between text-[#A6FE00]">
                        <span>+ Proteksi Packing Kayu Safety Box:</span>
                        <span>Aktif</span>
                      </div>
                    )}
                    {matchedOrder.asuransi && (
                      <div className="flex justify-between text-[#A6FE00]">
                        <span>+ Asuransi Pengiriman:</span>
                        <span>Terproteksi</span>
                      </div>
                    )}
                    <div className="flex justify-between font-bold text-base text-white pt-3 border-t border-[#222222]">
                      <span>TOTAL BAYAR:</span>
                      <span className="text-[#A6FE00] text-lg">
                        Rp {matchedOrder.total_bayar.toLocaleString('id-ID')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* INVOICE NOTA MODAL */}
        {showInvoiceModal && matchedOrder && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-[#121212] border border-cyan-500/40 rounded-3xl max-w-2xl w-full p-8 space-y-6 text-white font-sans max-h-[90vh] overflow-y-auto relative shadow-2xl">
              <div className="flex justify-between items-start pb-4 border-b border-[#222222]">
                <div>
                  <h3 className="font-syne font-extrabold text-2xl text-white">
                    JOV<span className="text-[#A6FE00]">TECH</span> INVOICE
                  </h3>
                  <p className="text-xs font-code text-cyan-400">OFFICIAL TRANSACTION RECEIPT</p>
                </div>

                <button
                  onClick={() => setShowInvoiceModal(false)}
                  className="px-3 py-1 bg-[#222222] hover:bg-[#333333] text-gray-300 rounded-lg text-xs font-code cursor-pointer"
                >
                  Tutup [ESC]
                </button>
              </div>

              <div className="space-y-4 font-code text-xs">
                <div className="grid grid-cols-2 gap-4 p-4 bg-[#080808] border border-[#222222] rounded-2xl">
                  <div>
                    <p className="text-gray-500">NO. TRANSAKSI:</p>
                    <p className="font-bold text-white text-sm">{matchedOrder.no_transaksi}</p>
                    <p className="text-gray-500 mt-2">METODE PEMBAYARAN:</p>
                    <p className="font-bold text-[#A6FE00] uppercase">{matchedOrder.metode_pembayaran}</p>
                  </div>

                  <div>
                    <p className="text-gray-500">PEMESAN:</p>
                    <p className="font-bold text-white">{matchedOrder.customer_name}</p>
                    <p className="text-gray-400 text-[11px]">{matchedOrder.customer_email}</p>
                    <p className="text-gray-500 mt-2">TANGGAL:</p>
                    <p className="text-white">{matchedOrder.created_at}</p>
                  </div>
                </div>

                {/* Items */}
                <div className="space-y-2">
                  <p className="font-bold text-white font-display">ITEM RINCIAN:</p>
                  {matchedOrder.items.map((i) => (
                    <div key={i.id} className="flex justify-between p-3 bg-[#080808] rounded-xl">
                      <span>{i.jumlah}x {i.product_name}</span>
                      <span className="font-bold text-[#A6FE00]">Rp {i.subtotal.toLocaleString('id-ID')}</span>
                    </div>
                  ))}
                </div>

                {/* Total */}
                <div className="p-4 bg-[#080808] border border-[#222222] rounded-2xl flex justify-between items-center text-sm">
                  <span className="font-bold">TOTAL BAYAR LUNAS:</span>
                  <span className="text-xl font-bold text-[#A6FE00]">
                    Rp {matchedOrder.total_bayar.toLocaleString('id-ID')}
                  </span>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  onClick={() => {
                    window.print();
                  }}
                  className="px-6 py-3 rounded-2xl bg-[#A6FE00] text-black font-bold font-display text-xs flex items-center gap-2 cursor-pointer glow-lime"
                >
                  <Printer className="w-4 h-4" />
                  Cetak Dokumen
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
