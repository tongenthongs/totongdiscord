import { PRICELIST_DATA } from './data';

export interface LiveOrder {
  id: string;
  buyerName: string;
  productName: string;
  price: string;
  category: string;
  categoryName: string;
  status: 'Sukses' | 'Selesai' | 'Diproses';
  relativeTime: string;
  timestamp: Date;
  initial: string;
  avatarBg: string;
}

const BUYER_SEEDS = [
  'Lizz_Gamer', 'menang_selalu', 'Anjani_Cute', 'Adit_Gamer', 'Rian99', 'WibuRoblox', 'Bagas_CDID', 
  'Sipaling_Joki', 'King_Bucin', 'Sientong_Funs', 'Roxas_RBX', 'Master_DDS', 'Ez_Win_Roblox', 
  'Fadhil_Gz', 'Zul_Pratama', 'Haikal_Ganteng', 'Irfan_Setiawan', 'Dani_Wibowo', 'Dani_CDID', 
  'Arif_Saputra', 'Eko_Pro', 'Budi_Santoso', 'Hendra_Gunawan', 'Kevin_Laksana', 'Farhan_Budiman', 
  'Reyhan_Ramadhan', 'Alvin_Siregar', 'Satria_Lubis', 'Yudha_Nasution', 'Danu_Ginting', 'Akbar_Tarigan', 
  'Rafli_Sitorus', 'Amanda_Rbx', 'Tasya_Kawaii', 'Bella_Gaming', 'Selly_Cute', 'Putri_Roblox', 
  'Nabilla_Chann', 'Zahra_Sari', 'Aulia_Utami', 'Kayla_Rahayu', 'Nanda_Wulandari', 'Dian_Kartika', 
  'Indah_Dewi', 'Fitri_Kusuma', 'Rini_Aulia', 'Mega_Lestari'
];

const AVATAR_BGS = [
  'bg-blue-600',
  'bg-slate-700',
  'bg-emerald-600',
  'bg-indigo-600',
  'bg-pink-600',
  'bg-amber-600',
  'bg-cyan-600',
  'bg-rose-600',
  'bg-purple-600'
];

// Helper to obfuscate buyer names to look exactly like the image: e.g., "Li****zz" or "me****ng"
function obfuscateName(name: string): string {
  if (name.length <= 4) {
    return name[0] + '****' + name[name.length - 1];
  }
  const start = name.substring(0, 2);
  const end = name.substring(name.length - 2);
  return `${start}****${end}`;
}

export function getRelativeTimeInIndonesian(timestamp: Date, now: Date): string {
  const startOfNow = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfTimestamp = new Date(timestamp.getFullYear(), timestamp.getMonth(), timestamp.getDate());
  const diffInMs = startOfNow.getTime() - startOfTimestamp.getTime();
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

  if (diffInDays <= 0) {
    const diffInSeconds = Math.floor((now.getTime() - timestamp.getTime()) / 1000);
    if (diffInSeconds < 60) {
      return 'Baru saja';
    }
    return 'Hari ini';
  }
  if (diffInDays === 1) {
    return 'Kemarin';
  }
  return `${diffInDays} hari yang lalu`;
}

export function generate1000Orders(): LiveOrder[] {
  const orders: LiveOrder[] = [];
  const now = new Date();

  // Filter only valid products from the pricelist
  const validProducts = PRICELIST_DATA.filter(item => !item.isComingSoon && item.price > 0);

  if (validProducts.length === 0) {
    return [];
  }

  // To make the times look completely natural, let's accumulate a staggered time offset
  // We'll start with a small offset (e.g., 8 seconds), and then add progressively larger randomized gaps
  let accumulatedSeconds = 8; 

  for (let i = 0; i < 1000; i++) {
    const id = `TX-${100000 + i}`;
    
    // Deterministic selection
    const rawBuyer = BUYER_SEEDS[i % BUYER_SEEDS.length];
    const buyerName = obfuscateName(rawBuyer);
    const initial = rawBuyer[0].toUpperCase();
    const avatarBg = AVATAR_BGS[(i * 3) % AVATAR_BGS.length];

    const product = validProducts[(i * 17) % validProducts.length];
    
    // Determine category names nicely without extra words
    let categoryName = '';
    if (product.category === 'joko') {
      categoryName = product.subCategory || 'Joki Roblox';
    } else if (product.category === 'gamepass_dds_kilat') {
      categoryName = 'GP DDS';
    } else if (product.category === 'gamepass_cdid') {
      categoryName = 'GP CDID';
    } else if (product.category === 'robux_instant') {
      categoryName = 'Robux Instant';
    } else {
      categoryName = product.category;
    }

    const orderTime = new Date(now.getTime() - accumulatedSeconds * 1000);

    // Staggering gap logic to make time gaps extremely authentic:
    // For the first few orders, let's keep gaps relatively small but distinct (e.g. 45s to 3m)
    // As we go deeper, we can add larger random increments (e.g., 5m to 25m)
    let gapSeconds = 0;
    if (i < 5) {
      // Gaps of 45 to 110 seconds
      gapSeconds = 45 + ((i * 13 + 7) % 66); 
    } else if (i < 20) {
      // Gaps of 2 to 5 minutes
      gapSeconds = 120 + ((i * 17 + 11) % 181);
    } else if (i < 100) {
      // Gaps of 8 to 22 minutes
      gapSeconds = 480 + ((i * 19 + 5) % 841);
    } else {
      // Gaps of 25 to 70 minutes
      gapSeconds = 1500 + ((i * 23 + 3) % 2701);
    }
    accumulatedSeconds += gapSeconds;

    orders.push({
      id,
      buyerName,
      productName: product.name,
      price: `Rp${product.price.toLocaleString('id-ID')}`,
      category: product.category,
      categoryName,
      status: 'Selesai',
      relativeTime: '', // Will be computed dynamically!
      timestamp: orderTime,
      initial,
      avatarBg
    });
  }

  return orders;
}

export function generateNewRandomOrder(): LiveOrder {
  const now = new Date();
  const id = `TX-${100000 + Math.floor(Math.random() * 900000)}`;
  
  const rawBuyer = BUYER_SEEDS[Math.floor(Math.random() * BUYER_SEEDS.length)];
  const buyerName = obfuscateName(rawBuyer);
  const initial = rawBuyer[0].toUpperCase();
  const avatarBg = AVATAR_BGS[Math.floor(Math.random() * AVATAR_BGS.length)];

  const validProducts = PRICELIST_DATA.filter(item => !item.isComingSoon && item.price > 0);
  const product = validProducts[Math.floor(Math.random() * validProducts.length)];
  
  let categoryName = '';
  if (product.category === 'joko') {
    categoryName = product.subCategory || 'Joki Roblox';
  } else if (product.category === 'gamepass_dds_kilat') {
    categoryName = 'GP DDS';
  } else if (product.category === 'gamepass_cdid') {
    categoryName = 'GP CDID';
  } else if (product.category === 'robux_instant') {
    categoryName = 'Robux Instant';
  } else {
    categoryName = product.category;
  }

  return {
    id,
    buyerName,
    productName: product.name,
    price: `Rp${product.price.toLocaleString('id-ID')}`,
    category: product.category,
    categoryName,
    status: 'Selesai',
    relativeTime: 'Baru saja',
    timestamp: now,
    initial,
    avatarBg
  };
}
