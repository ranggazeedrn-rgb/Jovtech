import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Product, SoftwareKey, OrderStatus } from '../types';
import {
  Terminal,
  TrendingUp,
  Package,
  KeyRound,
  DollarSign,
  Plus,
  Trash2,
  Edit2,
  CheckCircle2,
  RefreshCw,
  Clock,
  Layers,
  Upload
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    softwareKeys,
    addSoftwareKey,
    orders,
    updateOrderStatus,
    addToast
  } = useApp();

  const [adminTab, setAdminTab] = useState<'analytics' | 'inventory' | 'vault' | 'orders'>('inventory');

  // New Product Form State
  const [newProdName, setNewProdName] = useState('');
  const [newProdPrice, setNewProdPrice] = useState('1500000');
  const [newProdStock, setNewProdStock] = useState('10');
  const [newProdCategory, setNewProdCategory] = useState('1'); // CPU default
  const [newProdType, setNewProdType] = useState<'hardware' | 'software'>('hardware');
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdImg, setNewProdImg] = useState('https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=800&auto=format&fit=crop&q=80');
  const [newProdBrand, setNewProdBrand] = useState('Intel');
  const [newProdSocket, setNewProdSocket] = useState('LGA1700');
  const [newProdWattage, setNewProdWattage] = useState('125');

  // New Software Key Form State
  const [selectedSoftProdId, setSelectedSoftProdId] = useState<number>(801);
  const [newLicenseKeyStr, setNewLicenseKeyStr] = useState('');

  // Analytics Metrics
  const totalRevenue = orders.reduce((sum, o) => (o.status_pembayaran === 'paid' ? sum + o.total_bayar : sum), 0);
  const totalOrdersCount = orders.length;
  const totalSoldKeys = softwareKeys.filter((k) => k.status === 'sold').length;

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName) {
      addToast('error', 'Form Incomplete', 'Nama produk tidak boleh kosong.');
      return;
    }

    const newProd: Product = {
      id: Date.now(),
      category_id: parseInt(newProdCategory),
      nama_produk: newProdName,
      slug: newProdName.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      harga: parseFloat(newProdPrice) || 0,
      stok: parseInt(newProdStock) || 0,
      deskripsi: newProdDesc || 'Produk komponen berkualitas dari JovTech.',
      gambar: newProdImg,
      tipe: newProdType,
      spesifikasi_json: {
        brand: newProdBrand,
        socket: newProdType === 'hardware' ? newProdSocket : undefined,
        wattage: newProdType === 'hardware' ? parseInt(newProdWattage) || 0 : undefined
      }
    };

    addProduct(newProd);
    setNewProdName('');
  };

  const handleAddKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLicenseKeyStr) {
      addToast('error', 'Key Kosong', 'Masukkan string serial key.');
      return;
    }

    addSoftwareKey(selectedSoftProdId, newLicenseKeyStr);
    setNewLicenseKeyStr('');
  };

  return (
    <div className="py-8 bg-[#080808] min-h-screen font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Admin Header */}
        <div className="p-6 bg-[#121212] border border-[#FF0D25] rounded-2xl relative overflow-hidden flex flex-wrap items-center justify-between gap-4">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blueprint opacity-20 pointer-events-none"></div>
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF0D25]/10 border border-[#FF0D25]/40 text-[#FF0D25] text-xs font-code mb-2">
              <Terminal className="w-3.5 h-3.5" />
              ADMINISTRATOR CONTROL SUITE
            </div>
            <h2 className="font-syne font-extrabold text-2xl sm:text-3xl text-white">
              MANAJEMEN INVENTARIS &amp; <span className="text-[#FF0D25]">VAULT ADMIN</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#A0A0A0] mt-1 font-sans">
              Kelola stok hardware, harga, unggah serial key software, dan proses status pesanan pelanggan.
            </p>
          </div>
        </div>

        {/* Analytics KPI Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-code">
          <div className="p-5 bg-[#121212] border border-[#222222] rounded-2xl space-y-1">
            <div className="flex justify-between items-center text-gray-400 text-xs">
              <span>TOTAL REVENUE</span>
              <DollarSign className="w-4 h-4 text-[#A6FE00]" />
            </div>
            <p className="text-2xl font-bold text-[#A6FE00]">
              Rp {totalRevenue.toLocaleString('id-ID')}
            </p>
          </div>

          <div className="p-5 bg-[#121212] border border-[#222222] rounded-2xl space-y-1">
            <div className="flex justify-between items-center text-gray-400 text-xs">
              <span>TOTAL TRANSAKSI</span>
              <TrendingUp className="w-4 h-4 text-cyan-400" />
            </div>
            <p className="text-2xl font-bold text-white">{totalOrdersCount} Transaksi</p>
          </div>

          <div className="p-5 bg-[#121212] border border-[#222222] rounded-2xl space-y-1">
            <div className="flex justify-between items-center text-gray-400 text-xs">
              <span>TOTAL ITEM CATALOG</span>
              <Package className="w-4 h-4 text-purple-400" />
            </div>
            <p className="text-2xl font-bold text-white">{products.length} Produk</p>
          </div>

          <div className="p-5 bg-[#121212] border border-[#222222] rounded-2xl space-y-1">
            <div className="flex justify-between items-center text-gray-400 text-xs">
              <span>LISENSI DIGITAL TERJUAL</span>
              <KeyRound className="w-4 h-4 text-[#FF0D25]" />
            </div>
            <p className="text-2xl font-bold text-[#FF0D25]">{totalSoldKeys} Vault Key</p>
          </div>
        </div>

        {/* Admin Section Tabs */}
        <div className="p-2 bg-[#121212] border border-[#222222] rounded-2xl flex flex-wrap gap-2 font-display text-xs">
          <button
            onClick={() => setAdminTab('inventory')}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 ${
              adminTab === 'inventory'
                ? 'bg-[#A6FE00] text-black font-bold shadow-md'
                : 'bg-[#080808] text-gray-300 hover:text-white'
            }`}
          >
            <Package className="w-4 h-4" />
            Inventaris Hardware &amp; Software ({products.length})
          </button>

          <button
            onClick={() => setAdminTab('vault')}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 ${
              adminTab === 'vault'
                ? 'bg-[#FF0D25] text-white font-bold shadow-md'
                : 'bg-[#080808] text-gray-300 hover:text-white'
            }`}
          >
            <KeyRound className="w-4 h-4" />
            Vault Serial Keys Pool ({softwareKeys.length})
          </button>

          <button
            onClick={() => setAdminTab('orders')}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 ${
              adminTab === 'orders'
                ? 'bg-cyan-500 text-black font-bold shadow-md'
                : 'bg-[#080808] text-gray-300 hover:text-white'
            }`}
          >
            <Clock className="w-4 h-4" />
            Manajemen Pesanan ({orders.length})
          </button>
        </div>

        {/* --- TAB 1: INVENTORY MANAGEMENT --- */}
        {adminTab === 'inventory' && (
          <div className="space-y-6">
            
            {/* Add New Product Form */}
            <form onSubmit={handleCreateProduct} className="p-6 bg-[#121212] border border-[#222222] rounded-2xl space-y-4">
              <h3 className="font-syne font-bold text-base text-white flex items-center gap-2">
                <Plus className="w-4 h-4 text-[#A6FE00]" />
                TAMBAH PRODUK BARU KE KATALOG
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 font-code text-xs">
                <div>
                  <label className="text-gray-400 block mb-1">Nama Produk</label>
                  <input
                    type="text"
                    placeholder="Contoh: NVIDIA RTX 5080 16GB"
                    value={newProdName}
                    onChange={(e) => setNewProdName(e.target.value)}
                    className="w-full bg-[#080808] border border-[#222222] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-[#A6FE00]"
                  />
                </div>

                <div>
                  <label className="text-gray-400 block mb-1">Harga Fix (Rp)</label>
                  <input
                    type="number"
                    value={newProdPrice}
                    onChange={(e) => setNewProdPrice(e.target.value)}
                    className="w-full bg-[#080808] border border-[#222222] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-[#A6FE00]"
                  />
                </div>

                <div>
                  <label className="text-gray-400 block mb-1">Jumlah Stok</label>
                  <input
                    type="number"
                    value={newProdStock}
                    onChange={(e) => setNewProdStock(e.target.value)}
                    className="w-full bg-[#080808] border border-[#222222] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-[#A6FE00]"
                  />
                </div>

                <div>
                  <label className="text-gray-400 block mb-1">Tipe Produk</label>
                  <select
                    value={newProdType}
                    onChange={(e) => setNewProdType(e.target.value as 'hardware' | 'software')}
                    className="w-full bg-[#080808] border border-[#222222] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-[#A6FE00]"
                  >
                    <option value="hardware">Hardware Komponen</option>
                    <option value="software">Lisensi Digital Software</option>
                  </select>
                </div>

                <div>
                  <label className="text-gray-400 block mb-1">Brand</label>
                  <input
                    type="text"
                    value={newProdBrand}
                    onChange={(e) => setNewProdBrand(e.target.value)}
                    className="w-full bg-[#080808] border border-[#222222] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-[#A6FE00]"
                  />
                </div>

                {newProdType === 'hardware' && (
                  <>
                    <div>
                      <label className="text-gray-400 block mb-1">Socket (CPU / MB)</label>
                      <input
                        type="text"
                        placeholder="Contoh: LGA1700, AM5"
                        value={newProdSocket}
                        onChange={(e) => setNewProdSocket(e.target.value)}
                        className="w-full bg-[#080808] border border-[#222222] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-[#A6FE00]"
                      />
                    </div>

                    <div>
                      <label className="text-gray-400 block mb-1">Wattage Daya (Watt)</label>
                      <input
                        type="number"
                        value={newProdWattage}
                        onChange={(e) => setNewProdWattage(e.target.value)}
                        className="w-full bg-[#080808] border border-[#222222] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-[#A6FE00]"
                      />
                    </div>
                  </>
                )}

                <div className="sm:col-span-2">
                  <label className="text-gray-400 block mb-1">URL Gambar Produk</label>
                  <input
                    type="text"
                    value={newProdImg}
                    onChange={(e) => setNewProdImg(e.target.value)}
                    className="w-full bg-[#080808] border border-[#222222] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-[#A6FE00]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-[#A6FE00] hover:bg-[#8ee000] text-black font-display font-bold text-xs shadow-md glow-lime transition-all"
              >
                + Simpan Produk Baru
              </button>
            </form>

            {/* Inventory Table */}
            <div className="p-6 bg-[#121212] border border-[#222222] rounded-2xl overflow-x-auto space-y-4">
              <h3 className="font-syne font-bold text-base text-white">DAFTAR INVENTARIS</h3>

              <table className="w-full text-left font-code text-xs">
                <thead>
                  <tr className="border-b border-[#222222] text-gray-400">
                    <th className="py-2.5 px-3">PRODUK</th>
                    <th className="py-2.5 px-3">TIPE</th>
                    <th className="py-2.5 px-3">HARGA</th>
                    <th className="py-2.5 px-3">STOK</th>
                    <th className="py-2.5 px-3">AKSI</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#222222]">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-[#080808] transition-colors">
                      <td className="py-3 px-3 font-bold text-white flex items-center gap-2">
                        <img src={p.gambar} alt="" className="w-8 h-8 rounded bg-[#080808] object-cover" />
                        <span className="truncate max-w-xs">{p.nama_produk}</span>
                      </td>
                      <td className="py-3 px-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] ${p.tipe === 'software' ? 'bg-[#FF0D25]/20 text-[#FF0D25]' : 'bg-cyan-500/20 text-cyan-400'}`}>
                          {p.tipe.toUpperCase()}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-[#A6FE00] font-bold">
                        Rp {p.harga.toLocaleString('id-ID')}
                      </td>
                      <td className="py-3 px-3">
                        <input
                          type="number"
                          value={p.stok}
                          onChange={(e) => updateProduct(p.id, { stok: parseInt(e.target.value) || 0 })}
                          className="w-16 bg-[#080808] border border-[#222222] rounded px-2 py-1 text-white"
                        />
                      </td>
                      <td className="py-3 px-3">
                        <button
                          onClick={() => deleteProduct(p.id)}
                          className="text-[#FF0D25] hover:underline p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* --- TAB 2: SOFTWARE KEYS VAULT MANAGER --- */}
        {adminTab === 'vault' && (
          <div className="space-y-6">
            
            {/* Upload Key Form */}
            <form onSubmit={handleAddKey} className="p-6 bg-[#121212] border border-[#222222] rounded-2xl space-y-4">
              <h3 className="font-syne font-bold text-base text-white flex items-center gap-2">
                <Upload className="w-4 h-4 text-[#FF0D25]" />
                UNGGAH SERIAL KEY KE VAULT POOL
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-code text-xs">
                <div>
                  <label className="text-gray-400 block mb-1">Pilih Produk Software</label>
                  <select
                    value={selectedSoftProdId}
                    onChange={(e) => setSelectedSoftProdId(parseInt(e.target.value))}
                    className="w-full bg-[#080808] border border-[#222222] rounded-lg px-3 py-2 text-white focus:outline-none"
                  >
                    {products.filter((p) => p.tipe === 'software').map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.nama_produk}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-gray-400 block mb-1">Serial Key String</label>
                  <input
                    type="text"
                    placeholder="W11PRO-XXXX-XXXX-XXXX"
                    value={newLicenseKeyStr}
                    onChange={(e) => setNewLicenseKeyStr(e.target.value)}
                    className="w-full bg-[#080808] border border-[#222222] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-[#FF0D25]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-[#FF0D25] hover:bg-red-600 text-white font-display font-bold text-xs shadow-md glow-red transition-all"
              >
                + Simpan Key ke Vault
              </button>
            </form>

            {/* Keys Vault Pool Table */}
            <div className="p-6 bg-[#121212] border border-[#222222] rounded-2xl overflow-x-auto space-y-4">
              <h3 className="font-syne font-bold text-base text-white">DAFTAR KUNCI VAULT DALAM POOL</h3>

              <table className="w-full text-left font-code text-xs">
                <thead>
                  <tr className="border-b border-[#222222] text-gray-400">
                    <th className="py-2.5 px-3">PRODUK</th>
                    <th className="py-2.5 px-3">SERIAL KEY</th>
                    <th className="py-2.5 px-3">STATUS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#222222]">
                  {softwareKeys.map((key) => {
                    const prod = products.find((p) => p.id === key.product_id);
                    return (
                      <tr key={key.id} className="hover:bg-[#080808] transition-colors">
                        <td className="py-3 px-3 font-bold text-white">
                          {prod ? prod.nama_produk : `Product #${key.product_id}`}
                        </td>
                        <td className="py-3 px-3 text-[#A6FE00] font-bold tracking-wider">
                          {key.license_key}
                        </td>
                        <td className="py-3 px-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            key.status === 'available'
                              ? 'bg-[#A6FE00]/20 text-[#A6FE00]'
                              : 'bg-red-500/20 text-red-400'
                          }`}>
                            {key.status.toUpperCase()}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* --- TAB 3: ORDER STATUS MANAGER --- */}
        {adminTab === 'orders' && (
          <div className="p-6 bg-[#121212] border border-[#222222] rounded-2xl space-y-4">
            <h3 className="font-syne font-bold text-base text-white">DAFTAR PESANAN MASUK</h3>

            <div className="space-y-4 font-code text-xs">
              {orders.map((order) => (
                <div key={order.id} className="p-4 bg-[#080808] border border-[#222222] rounded-xl flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="font-bold text-white text-sm">{order.no_transaksi}</span>
                    <p className="text-gray-400 text-[11px]">{order.customer_name} ({order.customer_email})</p>
                    <p className="text-[#A6FE00] font-bold mt-1">Rp {order.total_bayar.toLocaleString('id-ID')}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-gray-400">Status:</span>
                    <select
                      value={order.status_pembayaran}
                      onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                      className="bg-[#121212] border border-[#222222] text-white rounded px-3 py-1.5 focus:outline-none"
                    >
                      <option value="pending">PENDING</option>
                      <option value="paid">PAID (DITERIMA)</option>
                      <option value="failed">FAILED</option>
                      <option value="cancelled">CANCELLED</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
