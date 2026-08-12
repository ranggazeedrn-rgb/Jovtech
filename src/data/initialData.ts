import { Category, Product, SoftwareKey, Order } from '../types';

export const INITIAL_CATEGORIES: Category[] = [
  { id: 1, nama_kategori: 'Processor (CPU)', slug: 'cpu', tipe: 'hardware' },
  { id: 2, nama_kategori: 'Motherboard', slug: 'motherboard', tipe: 'hardware' },
  { id: 3, nama_kategori: 'Graphics Card (GPU)', slug: 'gpu', tipe: 'hardware' },
  { id: 4, nama_kategori: 'Memory (RAM)', slug: 'ram', tipe: 'hardware' },
  { id: 5, nama_kategori: 'Power Supply (PSU)', slug: 'psu', tipe: 'hardware' },
  { id: 6, nama_kategori: 'Storage (SSD/HDD)', slug: 'storage', tipe: 'hardware' },
  { id: 7, nama_kategori: 'PC Case (Casing)', slug: 'casing', tipe: 'hardware' },
  { id: 8, nama_kategori: 'Software & OS License', slug: 'software', tipe: 'software' },
];

export const INITIAL_PRODUCTS: Product[] = [
  // --- CPU ---
  {
    id: 101,
    category_id: 1,
    nama_produk: 'Intel Core i9-14900K 24-Cores 3.2GHz',
    slug: 'intel-i9-14900k',
    harga: 9750000,
    stok: 12,
    deskripsi: 'Flagship Intel 14th Gen Desktop Processor dengan 24 Cores (8P + 16E) hingga 6.0GHz Turbo Speed.',
    gambar: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=800&auto=format&fit=crop&q=80',
    tipe: 'hardware',
    spesifikasi_json: {
      brand: 'Intel',
      socket: 'LGA1700',
      wattage: 253,
      capacity: '24 Cores / 32 Threads'
    }
  },
  {
    id: 102,
    category_id: 1,
    nama_produk: 'AMD Ryzen 7 7800X3D 8-Core 3D V-Cache',
    slug: 'amd-ryzen-7-7800x3d',
    harga: 6850000,
    stok: 18,
    deskripsi: 'Prosesor Gaming Terbaik di Dunia dengan Teknologi 3D V-Cache 96MB untuk FPS maksimal.',
    gambar: 'https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=800&auto=format&fit=crop&q=80',
    tipe: 'hardware',
    spesifikasi_json: {
      brand: 'AMD',
      socket: 'AM5',
      wattage: 120,
      capacity: '8 Cores / 16 Threads'
    }
  },
  {
    id: 103,
    category_id: 1,
    nama_produk: 'Intel Core i5-14600K 14-Cores 3.5GHz',
    slug: 'intel-i5-14600k',
    harga: 4850000,
    stok: 25,
    deskripsi: 'Performa manis untuk gaming & konten kreasi kelas menengah tinggi.',
    gambar: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=800&auto=format&fit=crop&q=80',
    tipe: 'hardware',
    spesifikasi_json: {
      brand: 'Intel',
      socket: 'LGA1700',
      wattage: 181,
      capacity: '14 Cores / 20 Threads'
    }
  },

  // --- MOTHERBOARD ---
  {
    id: 201,
    category_id: 2,
    nama_produk: 'ASUS ROG MAXIMUS Z790 HERO WiFi',
    slug: 'asus-rog-z790-hero',
    harga: 11200000,
    stok: 8,
    deskripsi: 'Motherboard flagship LGA1700 dengan PCIe 5.0, WiFi 6E, Thunderbolt 4 dan 20+1 power stages.',
    gambar: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80',
    tipe: 'hardware',
    spesifikasi_json: {
      brand: 'ASUS',
      socket: 'LGA1700',
      form_factor: 'ATX',
      wattage: 50
    }
  },
  {
    id: 202,
    category_id: 2,
    nama_produk: 'MSI MAG B650 TOMAHAWK WIFI AM5',
    slug: 'msi-b650-tomahawk',
    harga: 3950000,
    stok: 15,
    deskripsi: 'Motherboard AM5 tangguh untuk seri Ryzen 7000/8000/9000 dengan VRM dingin dan slot M.2 PCIe 5.0.',
    gambar: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?w=800&auto=format&fit=crop&q=80',
    tipe: 'hardware',
    spesifikasi_json: {
      brand: 'MSI',
      socket: 'AM5',
      form_factor: 'ATX',
      wattage: 40
    }
  },
  {
    id: 203,
    category_id: 2,
    nama_produk: 'GIGABYTE Z790 AORUS ELITE AX LGA1700',
    slug: 'gigabyte-z790-aorus-elite',
    harga: 4650000,
    stok: 10,
    deskripsi: 'Pilihan hemat kelas premium untuk CPU Intel Core 13th & 14th gen DDR5.',
    gambar: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80',
    tipe: 'hardware',
    spesifikasi_json: {
      brand: 'GIGABYTE',
      socket: 'LGA1700',
      form_factor: 'ATX',
      wattage: 45
    }
  },

  // --- GPU ---
  {
    id: 301,
    category_id: 3,
    nama_produk: 'ASUS ROG Strix GeForce RTX 4090 OC 24GB GDDR6X',
    slug: 'asus-rtx-4090-strix',
    harga: 36500000,
    stok: 5,
    deskripsi: 'Monster GPU terkencang dengan VRAM 24GB, DLSS 3.5, Vapor Chamber cooling & arsitektur Ada Lovelace.',
    gambar: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800&auto=format&fit=crop&q=80',
    tipe: 'hardware',
    spesifikasi_json: {
      brand: 'ASUS',
      vram: '24GB GDDR6X',
      wattage: 450,
      form_factor: '3.5-Slot ATX'
    }
  },
  {
    id: 302,
    category_id: 3,
    nama_produk: 'MSI Gaming X Slim GeForce RTX 4080 SUPER 16GB',
    slug: 'msi-rtx-4080-super',
    harga: 18900000,
    stok: 9,
    deskripsi: 'Kartu grafis 4K ultra gaming dengan 10240 CUDA Cores dan pendingin Tri Frozr 3.',
    gambar: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80',
    tipe: 'hardware',
    spesifikasi_json: {
      brand: 'MSI',
      vram: '16GB GDDR6X',
      wattage: 320,
      form_factor: '3-Slot ATX'
    }
  },
  {
    id: 303,
    category_id: 3,
    nama_produk: 'GIGABYTE Radeon RX 7900 XTX GAMING OC 24GB',
    slug: 'gigabyte-rx-7900-xtx',
    harga: 16800000,
    stok: 7,
    deskripsi: 'Flagship GPU AMD RDNA 3 dengan VRAM 24GB GDDR6 untuk gaming rata kanan & raytracing.',
    gambar: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800&auto=format&fit=crop&q=80',
    tipe: 'hardware',
    spesifikasi_json: {
      brand: 'GIGABYTE',
      vram: '24GB GDDR6',
      wattage: 355,
      form_factor: '3-Slot ATX'
    }
  },

  // --- RAM ---
  {
    id: 401,
    category_id: 4,
    nama_produk: 'CORSAIR DOMINATOR TITANIUM DDR5 64GB (2x32GB) 6000MHz',
    slug: 'corsair-dominator-64gb-ddr5',
    harga: 4950000,
    stok: 14,
    deskripsi: 'RAM DDR5 ultra premium dengan IC tersaring ketat, RGB top bar dapat disesuaikan & Intel XMP 3.0.',
    gambar: 'https://images.unsplash.com/photo-1562976540-1502c2145186?w=800&auto=format&fit=crop&q=80',
    tipe: 'hardware',
    spesifikasi_json: {
      brand: 'Corsair',
      capacity: '64GB (2x32GB)',
      speed: '6000MHz CL30',
      wattage: 15
    }
  },
  {
    id: 402,
    category_id: 4,
    nama_produk: 'G.SKILL Trident Z5 Neo RGB DDR5 32GB (2x16GB) 6000MHz',
    slug: 'gskill-trident-z5-32gb-ddr5',
    harga: 2350000,
    stok: 22,
    deskripsi: 'Dirancang khusus untuk platform AMD AM5 Ryzen 7000/9000 dengan dukungan AMD EXPO.',
    gambar: 'https://images.unsplash.com/photo-1562976540-1502c2145186?w=800&auto=format&fit=crop&q=80',
    tipe: 'hardware',
    spesifikasi_json: {
      brand: 'G.Skill',
      capacity: '32GB (2x16GB)',
      speed: '6000MHz CL30',
      wattage: 12
    }
  },

  // --- PSU ---
  {
    id: 501,
    category_id: 5,
    nama_produk: 'CORSAIR RM1000x Shift 1000W 80+ Gold Fully Modular ATX 3.0',
    slug: 'corsair-rm1000x-shift',
    harga: 3250000,
    stok: 11,
    deskripsi: 'Power supply ATX 3.0 native PCIe 5.0 12VHPHR cable, konektor samping inovatif & sertifikasi Gold.',
    gambar: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=800&auto=format&fit=crop&q=80',
    tipe: 'hardware',
    spesifikasi_json: {
      brand: 'Corsair',
      wattage: 1000,
      form_factor: 'ATX'
    }
  },
  {
    id: 502,
    category_id: 5,
    nama_produk: 'MSI MAG A850GL PCIE5 850W 80+ Gold Modular',
    slug: 'msi-a850gl-850w',
    harga: 1950000,
    stok: 20,
    deskripsi: 'Power supply efisiensi tinggi dengan dual color 16-pin connector keselamatan RTX 40 series.',
    gambar: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=800&auto=format&fit=crop&q=80',
    tipe: 'hardware',
    spesifikasi_json: {
      brand: 'MSI',
      wattage: 850,
      form_factor: 'ATX'
    }
  },

  // --- STORAGE ---
  {
    id: 601,
    category_id: 6,
    nama_produk: 'Samsung 990 PRO 2TB NVMe M.2 PCIe 4.0 SSD (7450MB/s)',
    slug: 'samsung-990-pro-2tb',
    harga: 3150000,
    stok: 30,
    deskripsi: 'King of Gen4 SSD dengan kecepatan baca sequential hingga 7450MB/s dan kontroler thermal pintar.',
    gambar: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800&auto=format&fit=crop&q=80',
    tipe: 'hardware',
    spesifikasi_json: {
      brand: 'Samsung',
      capacity: '2TB NVMe M.2',
      speed: 'Read 7450MB/s, Write 6900MB/s',
      wattage: 8
    }
  },

  // --- CASING ---
  {
    id: 701,
    category_id: 7,
    nama_produk: 'Lian Li O11 Vision Dual-Chamber Tempered Glass Black',
    slug: 'lian-li-o11-vision',
    harga: 2450000,
    stok: 9,
    deskripsi: 'Casing panoramik tanpa pilar kaca sudut dengan 3 sisi tempered glass transparan visual maksimal.',
    gambar: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800&auto=format&fit=crop&q=80',
    tipe: 'hardware',
    spesifikasi_json: {
      brand: 'Lian Li',
      form_factor: 'ATX / mATX / E-ATX',
      wattage: 0
    }
  },

  // --- SOFTWARE LICENSES ---
  {
    id: 801,
    category_id: 8,
    nama_produk: 'Microsoft Windows 11 Pro 64-Bit Digital Retail License Key',
    slug: 'win-11-pro-retail',
    harga: 185000,
    stok: 150,
    deskripsi: 'Lisensi Digital Original Windows 11 Pro. Aktivasi permanen online, bind ke akun Microsoft Anda.',
    gambar: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=800&auto=format&fit=crop&q=80',
    tipe: 'software',
    spesifikasi_json: {
      brand: 'Microsoft',
      license_type: 'Retail OEM Digital Key (1 PC)',
      delivery_time: 'Otomatis Instant Vault (< 10 Detik)'
    }
  },
  {
    id: 802,
    category_id: 8,
    nama_produk: 'Microsoft Office 2024 Professional Plus License Key',
    slug: 'office-2024-pro-plus',
    harga: 245000,
    stok: 90,
    deskripsi: 'Paket Office lengkap (Word, Excel, PowerPoint, Outlook, Access). Bebas berlangganan bulanan.',
    gambar: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&auto=format&fit=crop&q=80',
    tipe: 'software',
    spesifikasi_json: {
      brand: 'Microsoft',
      license_type: 'Lifetime Retail Key',
      delivery_time: 'Instant Vault Delivery'
    }
  },
  {
    id: 803,
    category_id: 8,
    nama_produk: 'Kaspersky Premium Total Security 2025 - 1 Year / 1 Device',
    slug: 'kaspersky-premium-1yr',
    harga: 125000,
    stok: 65,
    deskripsi: 'Perlindungan Antivirus & Cyber Security terbaik dengan VPN tak terbatas & Password Manager.',
    gambar: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&auto=format&fit=crop&q=80',
    tipe: 'software',
    spesifikasi_json: {
      brand: 'Kaspersky',
      license_type: '1 Year Subscription Key',
      delivery_time: 'Instant Vault Delivery'
    }
  },
  {
    id: 804,
    category_id: 8,
    nama_produk: 'Internet Download Manager (IDM) Lifetime License 1 PC',
    slug: 'idm-lifetime-1pc',
    harga: 175000,
    stok: 40,
    deskripsi: 'Serial Key Resmi Tonec IDM Aktivasi Permanen dengan pembaruan otomatis seumur hidup.',
    gambar: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80',
    tipe: 'software',
    spesifikasi_json: {
      brand: 'Tonec',
      license_type: 'Lifetime Official Key',
      delivery_time: 'Instant Vault Delivery'
    }
  }
];

export const INITIAL_SOFTWARE_KEYS: SoftwareKey[] = [
  { id: 1, product_id: 801, license_key: 'W11PRO-JV89-2900-XPLT-8812', status: 'available' },
  { id: 2, product_id: 801, license_key: 'W11PRO-JT00-1122-CYBR-9900', status: 'available' },
  { id: 3, product_id: 801, license_key: 'W11PRO-A6FE-0000-NEON-5544', status: 'available' },
  { id: 4, product_id: 802, license_key: 'OFF24-PROPLUS-8877-K900-3321', status: 'available' },
  { id: 5, product_id: 802, license_key: 'OFF24-PROPLUS-1234-ABCD-5678', status: 'available' },
  { id: 6, product_id: 803, license_key: 'KASP-PREM-2025-XX90-LIME-001', status: 'available' },
  { id: 7, product_id: 804, license_key: 'IDM-LFTM-8899-7711-2233-JOV1', status: 'available' },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 9001,
    no_transaksi: 'JOV-20260811-001',
    user_id: 1,
    customer_name: 'Ahmad Cyber',
    customer_email: 'ahmad@cybertech.id',
    total_bayar: 205000,
    ongkir: 20000,
    packing_kayu: false,
    asuransi: true,
    metode_pembayaran: 'qris',
    status_pembayaran: 'paid',
    created_at: '2026-08-11 14:20:00',
    courier_name: 'Digital Vault Auto Dispatch',
    resi_number: 'VAULT-DIGITAL-INSTANT-001',
    estimated_delivery: 'Selesai (< 10 Detik)',
    current_step_index: 2,
    tracking_history: [
      {
        timestamp: '2026-08-11 14:20:02',
        status: 'Lisensi Digital Terbuka',
        location: 'Customer Vault System',
        description: 'Serial key W11PRO-JV89-2900-XPLT-8812 telah dialokasikan & aktif di vault pelanggan.'
      },
      {
        timestamp: '2026-08-11 14:20:01',
        status: 'Alokasi Pool Vault',
        location: 'JovTech Server Center',
        description: 'Sistem otomatis mengambil lisensi Windows 11 Pro dari database vault pool.'
      },
      {
        timestamp: '2026-08-11 14:20:00',
        status: 'Pembayaran Diterima',
        location: 'Payment Gateway QRIS',
        description: 'Pembayaran Rp 205.000 terkonfirmasi lunas.'
      }
    ],
    items: [
      {
        id: 1,
        order_id: 9001,
        product_id: 801,
        product_name: 'Microsoft Windows 11 Pro 64-Bit Digital Retail License Key',
        jumlah: 1,
        harga_satuan: 185000,
        subtotal: 185000,
        assigned_license_key: 'W11PRO-JV89-2900-XPLT-8812',
        tipe: 'software',
        gambar: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=800&auto=format&fit=crop&q=80'
      }
    ]
  },
  {
    id: 9002,
    no_transaksi: 'JOV-20260811-002',
    user_id: 2,
    customer_name: 'Budi Rigmaster',
    customer_email: 'budi@rigmaster.com',
    total_bayar: 43400000,
    ongkir: 150000,
    packing_kayu: true,
    asuransi: true,
    metode_pembayaran: 'bca_va',
    status_pembayaran: 'paid',
    created_at: '2026-08-11 16:45:00',
    courier_name: 'JNE Express - Cargo Heavy Duty (Packing Kayu + Asuransi)',
    resi_number: 'JNE-JOV-8829102-ID',
    estimated_delivery: '13 Ags 2026',
    current_step_index: 3,
    tracking_history: [
      {
        timestamp: '2026-08-11 22:15:00',
        status: 'Paket Dalam Perjalanan Kurir (In Transit)',
        location: 'Hub Utama Jakarta Barat',
        description: 'Paket sedang diberangkatkan menuju Hub Transit Kota Tujuan dengan kurir kargo spesialis hardware.'
      },
      {
        timestamp: '2026-08-11 19:30:00',
        status: 'Pengemasan Box Kayu & Handover Kurir',
        location: 'JovTech Warehouse Tangsel',
        description: 'Hardware dibungkus bubble wrap tebal 5 lapis, peti kayu bersegel, dan diserahkan ke JNE Express Cargo.'
      },
      {
        timestamp: '2026-08-11 17:10:00',
        status: 'Quality Check & Test Socket',
        location: 'JovTech Tech Lab',
        description: 'Pemeriksaan kelengkapan komponen RTX 4090 OC & Ryzen 7 7800X3D, tes fungsi awal lolos 100%.'
      },
      {
        timestamp: '2026-08-11 16:45:00',
        status: 'Pembayaran Diterima (BCA VA)',
        location: 'Payment Gateway BCA',
        description: 'Pembayaran Rp 43.400.000 terkonfirmasi lunas.'
      }
    ],
    items: [
      {
        id: 2,
        order_id: 9002,
        product_id: 301,
        product_name: 'ASUS ROG Strix GeForce RTX 4090 OC 24GB GDDR6X',
        jumlah: 1,
        harga_satuan: 36500000,
        subtotal: 36500000,
        tipe: 'hardware',
        gambar: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800&auto=format&fit=crop&q=80'
      },
      {
        id: 3,
        order_id: 9002,
        product_id: 102,
        product_name: 'AMD Ryzen 7 7800X3D 8-Core 3D V-Cache',
        jumlah: 1,
        harga_satuan: 6850000,
        subtotal: 6850000,
        tipe: 'hardware',
        gambar: 'https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=800&auto=format&fit=crop&q=80'
      }
    ]
  }
];
