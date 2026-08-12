import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Product,
  CartItem,
  CustomPCBuild,
  Order,
  SoftwareKey,
  Role,
  ComponentCategoryKey,
  OrderStatus
} from '../types';
import { INITIAL_PRODUCTS, INITIAL_ORDERS, INITIAL_SOFTWARE_KEYS } from '../data/initialData';

export type ViewType = 'home' | 'builder' | 'catalog' | 'software' | 'vault' | 'admin' | 'tracking';

interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  description: string;
}

interface AppContextType {
  role: Role;
  setRole: (role: Role) => void;
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
  
  // Products
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (id: number, updated: Partial<Product>) => void;
  deleteProduct: (id: number) => void;

  // Software Vault
  softwareKeys: SoftwareKey[];
  addSoftwareKey: (productId: number, key: string) => void;

  // Custom PC Builder State
  customBuild: CustomPCBuild;
  selectBuildComponent: (category: ComponentCategoryKey, product: Product | undefined) => void;
  clearBuild: () => void;
  addBuildToCart: () => void;

  // Cart & Checkout
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: number) => void;
  updateCartQuantity: (productId: number, qty: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;

  // Orders
  orders: Order[];
  createOrder: (orderData: {
    customerName: string;
    customerEmail: string;
    paymentMethod: Order['metode_pembayaran'];
    packingKayu: boolean;
    asuransi: boolean;
  }) => Order;
  updateOrderStatus: (orderId: number, status: OrderStatus) => void;

  // Toast System
  toasts: ToastMessage[];
  addToast: (type: ToastMessage['type'], title: string, description: string) => void;
  removeToast: (id: string) => void;

  // Selected Product for Detail Modal
  selectedProductDetail: Product | null;
  setSelectedProductDetail: (product: Product | null) => void;

  // Search Filter & Tracking State
  globalSearch: string;
  setGlobalSearch: (q: string) => void;
  trackingSearchQuery: string;
  setTrackingSearchQuery: (q: string) => void;
  trackOrder: (noTx: string) => void;
  advanceOrderTrackingStep: (orderId: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<Role>('customer');
  const [activeView, setActiveView] = useState<ViewType>('home');
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [softwareKeys, setSoftwareKeys] = useState<SoftwareKey[]>(INITIAL_SOFTWARE_KEYS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [customBuild, setCustomBuild] = useState<CustomPCBuild>({});
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [selectedProductDetail, setSelectedProductDetail] = useState<Product | null>(null);
  const [globalSearch, setGlobalSearch] = useState('');
  const [trackingSearchQuery, setTrackingSearchQuery] = useState('JOV-20260811-002');

  const trackOrder = (noTx: string) => {
    setTrackingSearchQuery(noTx);
    setActiveView('tracking');
  };

  // Toast Handler
  const addToast = (type: ToastMessage['type'], title: string, description: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, type, title, description }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Product Management
  const addProduct = (newProd: Product) => {
    setProducts((prev) => [newProd, ...prev]);
    addToast('success', 'Produk Ditambahkan', `${newProd.nama_produk} berhasil disimpan ke database.`);
  };

  const updateProduct = (id: number, updated: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updated } : p))
    );
    addToast('info', 'Produk Diperbarui', `Sistem memperbarui data produk #${id}.`);
  };

  const deleteProduct = (id: number) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    addToast('warning', 'Produk Dihapus', `Produk #${id} dihapus dari inventaris.`);
  };

  // Software Key Management
  const addSoftwareKey = (productId: number, license_key: string) => {
    const newKey: SoftwareKey = {
      id: Date.now(),
      product_id: productId,
      license_key,
      status: 'available'
    };
    setSoftwareKeys((prev) => [...prev, newKey]);
    addToast('success', 'Lisensi Kunci Diunggah', `Product key tersimpan di Vault.`);
  };

  // PC Builder Logic
  const selectBuildComponent = (category: ComponentCategoryKey, product: Product | undefined) => {
    setCustomBuild((prev) => {
      const next = { ...prev };
      if (!product) {
        delete next[category];
      } else {
        next[category] = product;
      }
      return next;
    });

    if (product) {
      addToast('info', 'Komponen Dipilih', `${product.nama_produk} dimasukkan ke racikan.`);
    }
  };

  const clearBuild = () => {
    setCustomBuild({});
    addToast('info', 'Rakitan Direset', 'Semua komponen rakitan telah dikosongkan.');
  };

  const addBuildToCart = () => {
    const components = Object.values(customBuild).filter(Boolean) as Product[];
    if (components.length === 0) {
      addToast('warning', 'Rakitan Kosong', 'Pilih minimal 1 komponen sebelum menambah ke keranjang.');
      return;
    }

    setCart((prev) => {
      const updatedCart = [...prev];
      components.forEach((prod) => {
        const existing = updatedCart.find((item) => item.product.id === prod.id);
        if (existing) {
          existing.quantity += 1;
        } else {
          updatedCart.push({ product: prod, quantity: 1 });
        }
      });
      return updatedCart;
    });

    addToast('success', 'Rakitan Masuk Keranjang', `${components.length} komponen dimasukkan ke keranjang belanja.`);
    setIsCartOpen(true);
  };

  // Cart Actions
  const addToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prev, { product, quantity }];
      }
    });

    addToast('success', 'Masuk Keranjang', `${product.nama_produk} dimasukkan ke keranjang.`);
  };

  const removeFromCart = (productId: number) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: number, qty: number) => {
    if (qty <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity: qty } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // Order & Vault Direct Checkout
  const createOrder = ({
    customerName,
    customerEmail,
    paymentMethod,
    packingKayu,
    asuransi
  }: {
    customerName: string;
    customerEmail: string;
    paymentMethod: Order['metode_pembayaran'];
    packingKayu: boolean;
    asuransi: boolean;
  }): Order => {
    const subtotal = cart.reduce((acc, item) => acc + item.product.harga * item.quantity, 0);
    const hasHardware = cart.some((item) => item.product.tipe === 'hardware');
    const baseOngkir = hasHardware ? 45000 : 0;
    const extraPacking = packingKayu ? 50000 : 0;
    const extraAsuransi = asuransi ? Math.round(subtotal * 0.002) : 0;
    const totalOngkir = baseOngkir + extraPacking + extraAsuransi;
    const totalBayar = subtotal + totalOngkir;

    const newOrderId = Date.now();
    const noTx = `JOV-${new Date().toISOString().slice(0,10).replace(/-/g,'')}-${Math.floor(1000 + Math.random() * 9000)}`;

    // Software License Keys auto assignment if software
    const updatedSoftwareKeys = [...softwareKeys];
    const orderItems = cart.map((item, idx) => {
      let assignedKey: string | undefined = undefined;

      if (item.product.tipe === 'software') {
        // Find available key
        const availIndex = updatedSoftwareKeys.findIndex(
          (k) => k.product_id === item.product.id && k.status === 'available'
        );
        if (availIndex > -1) {
          assignedKey = updatedSoftwareKeys[availIndex].license_key;
          updatedSoftwareKeys[availIndex].status = 'sold';
          updatedSoftwareKeys[availIndex].assigned_to_order_id = newOrderId;
        } else {
          // Generate realistic placeholder key if pool empty
          assignedKey = `${item.product.slug.substring(0, 5).toUpperCase()}-AUTO-${Math.floor(1000 + Math.random() * 9000)}-VAULT`;
        }
      }

      return {
        id: newOrderId + idx + 1,
        order_id: newOrderId,
        product_id: item.product.id,
        product_name: item.product.nama_produk,
        jumlah: item.quantity,
        harga_satuan: item.product.harga,
        subtotal: item.product.harga * item.quantity,
        assigned_license_key: assignedKey,
        tipe: item.product.tipe,
        gambar: item.product.gambar
      };
    });

    setSoftwareKeys(updatedSoftwareKeys);

    const isSoftwareOnly = orderItems.every((item) => item.tipe === 'software');

    const newOrder: Order = {
      id: newOrderId,
      no_transaksi: noTx,
      user_id: 1,
      customer_name: customerName || 'Pelanggan JovTech',
      customer_email: customerEmail || 'customer@jovtech.id',
      total_bayar: totalBayar,
      ongkir: totalOngkir,
      packing_kayu: packingKayu,
      asuransi: asuransi,
      metode_pembayaran: paymentMethod,
      status_pembayaran: 'paid', // Auto confirm for seamless test demo
      created_at: new Date().toLocaleString('id-ID'),
      items: orderItems,
      courier_name: isSoftwareOnly
        ? 'Digital Vault Auto Dispatch'
        : 'JNE Express Cargo (Packing Kayu + Asuransi)',
      resi_number: isSoftwareOnly
        ? `VAULT-INSTANT-${Math.floor(1000 + Math.random() * 9000)}`
        : `JNE-${noTx}`,
      estimated_delivery: isSoftwareOnly ? 'Selesai (< 10 Detik)' : '3-4 Hari Kerja',
      current_step_index: isSoftwareOnly ? 2 : 1,
      tracking_history: [
        {
          timestamp: new Date().toLocaleString('id-ID'),
          status: isSoftwareOnly ? 'Lisensi Terbuka di Vault' : 'QC & Persiapan Komponen',
          location: isSoftwareOnly ? 'Customer Vault' : 'JovTech Tech Lab',
          description: isSoftwareOnly
            ? 'Serial key telah dialokasikan otomatis dan siap digunakan.'
            : 'Pembayaran terverfirmasi lunas. Komponen hardware disiapkan untuk uji Socket & QC Stress Test.'
        },
        {
          timestamp: new Date().toLocaleString('id-ID'),
          status: 'Pembayaran Diterima',
          location: 'Payment Gateway',
          description: `Pembayaran Rp ${totalBayar.toLocaleString('id-ID')} terkonfirmasi.`
        }
      ]
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setIsCartOpen(false);

    addToast('success', 'Transaksi Berhasil!', `No. Pesanan: ${noTx}. Lisensi & pengiriman dapat dilacak.`);
    return newOrder;
  };

  const advanceOrderTrackingStep = (orderId: number) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        const isSoftware = o.items.every((i) => i.tipe === 'software');
        const maxStep = isSoftware ? 2 : 4;
        const nextStep = Math.min((o.current_step_index || 0) + 1, maxStep);

        const newLogMap: { [step: number]: { status: string; location: string; description: string } } = isSoftware
          ? {
              1: { status: 'Alokasi Pool Key', location: 'Server Vault', description: 'Serial key diambil dari pool terenkripsi.' },
              2: { status: 'Lisensi Digital Terbuka', location: 'Customer Vault System', description: 'Serial key telah aktif sepenuhnya.' }
            }
          : {
              1: { status: 'QC & Socket Test Passed', location: 'JovTech Lab', description: 'Uji kestabilan voltase & socket komponen selesai.' },
              2: { status: 'Peti Kayu Bersegel Selesai', location: 'Warehouse Tangsel', description: 'Paket hardware dikemas peti kayu tahan benturan.' },
              3: { status: 'Paket Diambil Kurir Kargo (In Transit)', location: 'Hub Transit Jakarta', description: 'Paket dalam perjalanan ekspedisi ke kota tujuan.' },
              4: { status: 'Paket Tiba di Alamat Tujuan (Delivered)', location: 'Alamat Pelanggan', description: 'Diserahkan langsung dan diterima pelanggan.' }
            };

        const newLog = newLogMap[nextStep] || {
          status: 'Status Diperbarui',
          location: 'JovTech System',
          description: 'Sistem memperbarui status pelacakan.'
        };

        const updatedHistory = [
          {
            timestamp: new Date().toLocaleString('id-ID'),
            ...newLog
          },
          ...(o.tracking_history || [])
        ];

        return {
          ...o,
          current_step_index: nextStep,
          tracking_history: updatedHistory
        };
      })
    );

    addToast('info', 'Tracking Diperbarui', `Status pengiriman order #${orderId} telah diperbarui ke tahap berikutnya.`);
  };

  const updateOrderStatus = (orderId: number, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status_pembayaran: status } : o))
    );
    addToast('info', 'Status Pesanan Diperbarui', `Order #${orderId} diubah ke [${status.toUpperCase()}].`);
  };

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        activeView,
        setActiveView,
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        softwareKeys,
        addSoftwareKey,
        customBuild,
        selectBuildComponent,
        clearBuild,
        addBuildToCart,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        orders,
        createOrder,
        updateOrderStatus,
        toasts,
        addToast,
        removeToast,
        selectedProductDetail,
        setSelectedProductDetail,
        globalSearch,
        setGlobalSearch,
        trackingSearchQuery,
        setTrackingSearchQuery,
        trackOrder,
        advanceOrderTrackingStep
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
