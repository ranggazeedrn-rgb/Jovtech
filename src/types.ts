export type Role = 'customer' | 'admin';

export type CategoryType = 'hardware' | 'software';

export interface Category {
  id: number;
  nama_kategori: string;
  slug: string;
  tipe: CategoryType;
}

export interface SpecificationJSON {
  brand?: string;
  socket?: string; // e.g. 'LGA1700', 'AM5', 'AM4', 'LGA1200'
  form_factor?: string; // e.g. 'ATX', 'mATX', 'ITX'
  vram?: string; // e.g. '16GB GDDR6X'
  wattage?: number; // e.g. 125, 320, 850
  capacity?: string; // e.g. '32GB (2x16GB)', '1TB NVMe'
  speed?: string;
  license_type?: string; // e.g. 'Retail Key 1 PC', 'Bind to Account'
  delivery_time?: string; // e.g. 'Instant (< 1 min)'
}

export interface Product {
  id: number;
  category_id: number;
  nama_produk: string;
  slug: string;
  harga: number;
  stok: number;
  deskripsi: string;
  spesifikasi_json: SpecificationJSON;
  gambar: string;
  tipe: CategoryType;
  is_preorder?: boolean;
}

export interface SoftwareKey {
  id: number;
  product_id: number;
  license_key: string;
  status: 'available' | 'sold';
  assigned_to_order_id?: number;
}

export type OrderStatus = 'pending' | 'paid' | 'failed' | 'cancelled';

export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number;
  product_name: string;
  jumlah: number;
  harga_satuan: number;
  subtotal: number;
  assigned_license_key?: string;
  tipe: CategoryType;
  gambar?: string;
}

export interface TrackingLog {
  timestamp: string;
  status: string;
  location: string;
  description: string;
}

export interface Order {
  id: number;
  no_transaksi: string;
  user_id: number;
  customer_name: string;
  customer_email: string;
  total_bayar: number;
  ongkir: number;
  packing_kayu: boolean;
  asuransi: boolean;
  metode_pembayaran: 'qris' | 'gopay' | 'bca_va' | 'mandiri_va' | 'credit_card';
  status_pembayaran: OrderStatus;
  snap_token?: string;
  created_at: string;
  items: OrderItem[];
  courier_name?: string;
  resi_number?: string;
  estimated_delivery?: string;
  current_step_index?: number;
  tracking_history?: TrackingLog[];
}

export type ComponentCategoryKey = 'cpu' | 'motherboard' | 'gpu' | 'ram' | 'psu' | 'storage' | 'casing';

export interface CustomPCBuild {
  cpu?: Product;
  motherboard?: Product;
  gpu?: Product;
  ram?: Product;
  psu?: Product;
  storage?: Product;
  casing?: Product;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
