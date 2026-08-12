import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, KeyRound, Copy, Check, FileText, PackageCheck, Zap, Truck } from 'lucide-react';

export const UserVaultView: React.FC = () => {
  const { orders, addToast, trackOrder } = useApp();
  const [copiedKeyId, setCopiedKeyId] = useState<string | null>(null);

  // Extract all assigned digital software keys across orders
  const digitalKeysVault = orders.flatMap((o) =>
    o.items
      .filter((i) => i.assigned_license_key)
      .map((i) => ({
        orderNo: o.no_transaksi,
        orderDate: o.created_at,
        productName: i.product_name,
        key: i.assigned_license_key!,
        gambar: i.gambar
      }))
  );

  const handleCopyKey = (key: string) => {
    navigator.clipboard.writeText(key);
    setCopiedKeyId(key);
    addToast('success', 'Serial Key Disalin', `Kunci lisensi ${key} tersimpan di clipboard.`);
    setTimeout(() => setCopiedKeyId(null), 2500);
  };

  return (
    <div className="py-8 bg-[#080808] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Banner Header */}
        <div className="p-6 bg-[#121212] border border-cyan-500/40 rounded-2xl relative overflow-hidden flex flex-wrap items-center justify-between gap-4">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blueprint opacity-30 pointer-events-none"></div>
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#222222] text-xs font-code text-cyan-400 mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              CUSTOMER DASHBOARD &amp; DIGITAL VAULT
            </div>
            <h2 className="font-syne font-extrabold text-2xl sm:text-3xl text-white">
              VAULT LISENSI &amp; <span className="text-cyan-400">RIWAYAT PESANAN</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#A0A0A0] mt-1 font-sans">
              Kelola kunci lisensi software digital instant dan pantau status transaksi hardware Anda secara real-time.
            </p>
          </div>
        </div>

        {/* Digital License Vault Section */}
        <div className="p-6 bg-[#121212] border border-[#222222] rounded-2xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-syne font-bold text-lg text-white flex items-center gap-2">
              <KeyRound className="w-5 h-5 text-[#FF0D25]" />
              VAULT KUNCI LISENSI DIGITAL ({digitalKeysVault.length})
            </h3>
            <span className="text-xs font-code text-[#A6FE00]">AUTO DISPATCH ACTIVE</span>
          </div>

          {digitalKeysVault.length === 0 ? (
            <div className="p-8 text-center bg-[#080808] border border-[#222222] rounded-xl space-y-2">
              <KeyRound className="w-8 h-8 text-gray-600 mx-auto" />
              <p className="font-display font-bold text-sm text-white">Vault Lisensi Masih Kosong</p>
              <p className="text-xs text-gray-400">Beli produk lisensi digital (Windows, Office, Kaspersky) untuk membukanya secara instant.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {digitalKeysVault.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-[#080808] border border-[#222222] hover:border-cyan-500 rounded-xl space-y-3 transition-colors relative overflow-hidden"
                >
                  <div className="flex justify-between items-start">
                    <span className="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-code text-[10px]">
                      UNLOCKED • {item.orderNo}
                    </span>
                    <span className="text-[10px] text-gray-500 font-code">{item.orderDate}</span>
                  </div>

                  <h4 className="font-display font-bold text-xs text-white">
                    {item.productName}
                  </h4>

                  {/* Serial Key Copy Box */}
                  <div className="p-3 bg-[#121212] border border-[#222222] rounded-lg flex items-center justify-between gap-2 font-code">
                    <span className="text-xs font-bold text-[#A6FE00] tracking-wider truncate">
                      {item.key}
                    </span>

                    <button
                      onClick={() => handleCopyKey(item.key)}
                      className="px-2.5 py-1 rounded bg-[#222222] hover:bg-[#A6FE00] hover:text-black text-gray-200 text-[11px] font-bold transition-colors flex items-center gap-1 shrink-0"
                    >
                      {copiedKeyId === item.key ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-black" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy Key
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Order History Table Section */}
        <div className="p-6 bg-[#121212] border border-[#222222] rounded-2xl space-y-4">
          <h3 className="font-syne font-bold text-lg text-white flex items-center gap-2">
            <PackageCheck className="w-5 h-5 text-[#A6FE00]" />
            RIWAYAT TRANSAKSI PESANAN
          </h3>

          <div className="space-y-4 font-code text-xs">
            {orders.map((order) => (
              <div
                key={order.id}
                className="p-5 bg-[#080808] border border-[#222222] rounded-xl space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#222222]">
                  <div>
                    <span className="text-white font-bold text-sm">{order.no_transaksi}</span>
                    <p className="text-gray-400 text-[11px] mt-0.5">Pemesan: {order.customer_name} ({order.customer_email})</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className={`px-2.5 py-1 rounded-full font-bold uppercase text-[10px] ${
                      order.status_pembayaran === 'paid'
                        ? 'bg-[#A6FE00]/20 text-[#A6FE00] border border-[#A6FE00]/40'
                        : 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                    }`}>
                      STATUS: {order.status_pembayaran}
                    </span>

                    <span className="text-gray-400 text-[11px]">{order.created_at}</span>
                  </div>
                </div>

                {/* Items List */}
                <div className="space-y-2">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex justify-between items-center text-gray-300">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-[#A6FE00]">{item.jumlah}x</span>
                        <span className="truncate">{item.product_name}</span>
                      </div>
                      <span className="font-bold text-white shrink-0 ml-2">
                        Rp {item.subtotal.toLocaleString('id-ID')}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Total Summary */}
                <div className="pt-3 border-t border-[#222222] flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[11px] text-gray-400">
                    Metode: <span className="text-white uppercase">{order.metode_pembayaran}</span>
                    {order.packing_kayu && <span className="ml-2 text-[#A6FE00]">+ Packing Kayu</span>}
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => trackOrder(order.no_transaksi)}
                      className="px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500 hover:text-black border border-cyan-500/40 text-cyan-300 text-xs font-bold transition-all flex items-center gap-1.5"
                    >
                      <Truck className="w-3.5 h-3.5" />
                      Lacak Status Resi
                    </button>

                    <div className="text-right">
                      <span className="text-gray-400 mr-2 text-[11px]">TOTAL BAYAR:</span>
                      <span className="text-base font-bold text-[#A6FE00]">
                        Rp {order.total_bayar.toLocaleString('id-ID')}
                      </span>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
