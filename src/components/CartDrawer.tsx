import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ShieldCheck,
  Package,
  QrCode,
  CreditCard,
  Building2,
  Check,
  ArrowRight,
  Zap,
  Lock
} from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    createOrder,
    setActiveView
  } = useApp();

  const [isCheckoutStep, setIsCheckoutStep] = useState(false);
  const [customerName, setCustomerName] = useState('Rangga Jovtech');
  const [customerEmail, setCustomerEmail] = useState('rangga@jovtech.id');
  const [packingKayu, setPackingKayu] = useState(true);
  const [asuransi, setAsuransi] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<'qris' | 'gopay' | 'bca_va' | 'mandiri_va' | 'credit_card'>('qris');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isCartOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.product.harga * item.quantity, 0);
  const hasHardware = cart.some((item) => item.product.tipe === 'hardware');
  
  const baseOngkir = hasHardware ? 45000 : 0;
  const extraPacking = packingKayu && hasHardware ? 50000 : 0;
  const extraAsuransi = asuransi ? Math.round(subtotal * 0.002) : 0;
  const totalOngkir = baseOngkir + extraPacking + extraAsuransi;
  const grandTotal = subtotal + totalOngkir;

  const handleProcessPayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      createOrder({
        customerName,
        customerEmail,
        paymentMethod,
        packingKayu,
        asuransi
      });
      setIsProcessing(false);
      setIsCheckoutStep(false);
      setActiveView('vault');
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-lg bg-[#121212] border-l border-[#222222] h-full flex flex-col justify-between relative shadow-2xl overflow-hidden">
        
        {/* Drawer Header */}
        <div className="p-5 border-b border-[#222222] bg-[#080808] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#A6FE00]" />
            <h3 className="font-display font-bold text-base text-white">
              {isCheckoutStep ? 'PEMBAYARAN &amp; CHECKOUT' : 'KERANJANG BELANJA'}
            </h3>
            <span className="px-2 py-0.5 rounded-full bg-[#222222] text-xs font-code text-[#A6FE00]">
              {cart.length} Item
            </span>
          </div>

          <button
            onClick={() => {
              setIsCartOpen(false);
              setIsCheckoutStep(false);
            }}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-[#222222] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body Area */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {cart.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <ShoppingBag className="w-12 h-12 text-gray-600 mx-auto" />
              <p className="font-display font-bold text-white">Keranjang Belanja Kosong</p>
              <p className="text-xs text-gray-400 max-w-xs mx-auto">
                Tambahkan komponen PC Hardware atau Digital Software License dari katalog untuk mulai bertransaksi.
              </p>
            </div>
          ) : !isCheckoutStep ? (
            /* --- STEP 1: CART ITEMS REVIEW --- */
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.product.id}
                  className="p-3.5 bg-[#080808] border border-[#222222] rounded-2xl flex gap-3 items-center justify-between"
                >
                  <div className="w-14 h-14 rounded-xl bg-[#121212] border border-[#222222] p-1 shrink-0 overflow-hidden">
                    <img
                      src={item.product.gambar}
                      alt={item.product.nama_produk}
                      className="w-full h-full object-cover rounded-lg"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="min-w-0 flex-1 space-y-1">
                    <h4 className="font-display font-bold text-xs text-white truncate">
                      {item.product.nama_produk}
                    </h4>
                    <p className="font-code text-xs text-[#A6FE00] font-bold">
                      Rp {item.product.harga.toLocaleString('id-ID')}
                    </p>
                  </div>

                  {/* Quantity Actions */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center border border-[#222222] rounded-lg bg-[#121212]">
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                        className="p-1 text-gray-400 hover:text-white"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2 text-xs font-code font-bold text-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                        className="p-1 text-gray-400 hover:text-white"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-gray-500 hover:text-[#FF0D25] p-1 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}

              <div className="pt-2 text-right">
                <button
                  onClick={clearCart}
                  className="text-xs text-red-400 hover:underline font-code"
                >
                  Kosongkan Keranjang
                </button>
              </div>
            </div>
          ) : (
            /* --- STEP 2: CHECKOUT FORM & OPTIONS --- */
            <div className="space-y-5 font-code text-xs">
              
              {/* Customer Data */}
              <div className="space-y-3 p-4 bg-[#080808] border border-[#222222] rounded-xl">
                <h4 className="font-bold text-white uppercase font-display">1. DATA PEMBELI</h4>
                
                <div>
                  <label className="text-gray-400 block mb-1">Nama Lengkap</label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-[#121212] border border-[#222222] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-[#A6FE00]"
                  />
                </div>

                <div>
                  <label className="text-gray-400 block mb-1">Email (Untuk Kirim Invoice &amp; License)</label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full bg-[#121212] border border-[#222222] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-[#A6FE00]"
                  />
                </div>
              </div>

              {/* Hardware Protection Toggles */}
              {hasHardware && (
                <div className="space-y-2 p-4 bg-[#080808] border border-[#222222] rounded-xl">
                  <h4 className="font-bold text-white uppercase font-display flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-[#A6FE00]" />
                    2. PROTEKSI HARDWARE DISPATCH
                  </h4>

                  <label className="flex items-center justify-between p-2 rounded-lg bg-[#121212] cursor-pointer">
                    <span className="flex items-center gap-2 text-gray-300">
                      <Package className="w-4 h-4 text-[#A6FE00]" />
                      Packing Kayu Keamanan (+Rp 50.000)
                    </span>
                    <input
                      type="checkbox"
                      checked={packingKayu}
                      onChange={(e) => setPackingKayu(e.target.checked)}
                      className="accent-[#A6FE00] w-4 h-4"
                    />
                  </label>

                  <label className="flex items-center justify-between p-2 rounded-lg bg-[#121212] cursor-pointer">
                    <span className="flex items-center gap-2 text-gray-300">
                      <ShieldCheck className="w-4 h-4 text-cyan-400" />
                      Asuransi Pengiriman 100% (+0.2%)
                    </span>
                    <input
                      type="checkbox"
                      checked={asuransi}
                      onChange={(e) => setAsuransi(e.target.checked)}
                      className="accent-[#A6FE00] w-4 h-4"
                    />
                  </label>
                </div>
              )}

              {/* Payment Method Selector */}
              <div className="space-y-3 p-4 bg-[#080808] border border-[#222222] rounded-xl">
                <h4 className="font-bold text-white uppercase font-display">3. METODE PEMBAYARAN</h4>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setPaymentMethod('qris')}
                    className={`p-2.5 rounded-lg border text-left flex items-center gap-2 ${
                      paymentMethod === 'qris'
                        ? 'border-[#A6FE00] bg-[#A6FE00]/10 text-[#A6FE00] font-bold'
                        : 'border-[#222222] bg-[#121212] text-gray-300'
                    }`}
                  >
                    <QrCode className="w-4 h-4" />
                    QRIS Instant
                  </button>

                  <button
                    onClick={() => setPaymentMethod('bca_va')}
                    className={`p-2.5 rounded-lg border text-left flex items-center gap-2 ${
                      paymentMethod === 'bca_va'
                        ? 'border-[#A6FE00] bg-[#A6FE00]/10 text-[#A6FE00] font-bold'
                        : 'border-[#222222] bg-[#121212] text-gray-300'
                    }`}
                  >
                    <Building2 className="w-4 h-4" />
                    BCA Virtual Acc
                  </button>

                  <button
                    onClick={() => setPaymentMethod('gopay')}
                    className={`p-2.5 rounded-lg border text-left flex items-center gap-2 ${
                      paymentMethod === 'gopay'
                        ? 'border-[#A6FE00] bg-[#A6FE00]/10 text-[#A6FE00] font-bold'
                        : 'border-[#222222] bg-[#121212] text-gray-300'
                    }`}
                  >
                    <Zap className="w-4 h-4 text-[#A6FE00]" />
                    GoPay / E-Wallet
                  </button>

                  <button
                    onClick={() => setPaymentMethod('credit_card')}
                    className={`p-2.5 rounded-lg border text-left flex items-center gap-2 ${
                      paymentMethod === 'credit_card'
                        ? 'border-[#A6FE00] bg-[#A6FE00]/10 text-[#A6FE00] font-bold'
                        : 'border-[#222222] bg-[#121212] text-gray-300'
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    Kartu Kredit
                  </button>
                </div>

                {/* QRIS Graphic Preview if QRIS */}
                {paymentMethod === 'qris' && (
                  <div className="p-3 bg-[#121212] border border-[#222222] rounded-xl text-center space-y-2">
                    <div className="w-32 h-32 mx-auto bg-white p-2 rounded-lg flex items-center justify-center">
                      {/* Stylized QR Code SVG graphic */}
                      <svg viewBox="0 0 100 100" className="w-full h-full text-black">
                        <path fill="currentColor" d="M0,0 h30 v30 h-30 z M10,10 h10 v10 h-10 z M70,0 h30 v30 h-30 z M80,10 h10 v10 h-10 z M0,70 h30 v30 h-30 z M10,80 h10 v10 h-10 z M40,10 h10 v10 h-10 z M10,40 h10 v20 h-10 z M40,40 h20 v20 h-20 z M70,40 h20 v10 h-20 z M40,70 h20 v20 h-20 z M70,70 h30 v30 h-30 z" />
                      </svg>
                    </div>
                    <p className="text-[10px] text-gray-400">Scan QRIS menggunakan BCA Mobile, GoPay, OVO, atau ShopeePay.</p>
                  </div>
                )}
              </div>

            </div>
          )}
        </div>

        {/* Drawer Footer Summary */}
        <div className="p-5 border-t border-[#222222] bg-[#080808] space-y-3 font-code text-xs">
          <div className="space-y-1.5 text-[#A0A0A0]">
            <div className="flex justify-between">
              <span>Subtotal Produk ({cart.length})</span>
              <span className="text-white font-bold">Rp {subtotal.toLocaleString('id-ID')}</span>
            </div>

            {hasHardware && (
              <div className="flex justify-between">
                <span>Ongkir + Proteksi Packing</span>
                <span className="text-white">Rp {totalOngkir.toLocaleString('id-ID')}</span>
              </div>
            )}

            <div className="flex justify-between pt-2 border-t border-[#222222] text-sm text-white font-bold">
              <span>TOTAL PEMBAYARAN</span>
              <span className="text-[#A6FE00]">Rp {grandTotal.toLocaleString('id-ID')}</span>
            </div>
          </div>

          {!isCheckoutStep ? (
            <button
              onClick={() => setIsCheckoutStep(true)}
              disabled={cart.length === 0}
              className="w-full py-3.5 rounded-xl bg-[#A6FE00] hover:bg-[#8ee000] text-black font-display font-bold text-sm transition-all shadow-md glow-lime disabled:opacity-40 flex items-center justify-center gap-2"
            >
              Lanjut Ke Pembayaran
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setIsCheckoutStep(false)}
                className="py-3 rounded-xl bg-[#121212] hover:bg-[#1a1a1a] border border-[#222222] text-gray-300 font-display font-bold text-xs"
              >
                &larr; Kembali
              </button>

              <button
                onClick={handleProcessPayment}
                disabled={isProcessing}
                className="py-3 rounded-xl bg-[#A6FE00] hover:bg-[#8ee000] text-black font-display font-bold text-xs transition-all shadow-md glow-lime flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <Zap className="w-4 h-4 animate-spin" />
                    Memproses...
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    Bayar &amp; Unlock Vault
                  </>
                )}
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
