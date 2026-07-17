import { PricelistItem } from './types';

export const CATEGORIES_CONFIG = [
  {
    id: 'joko',
    name: 'JOKO ROBLOX',
    icon: 'Zap',
    badge: 'PROSES JOKI',
    color: 'from-blue-500 to-indigo-600',
    description: '⚠️ Info: Layanan Joko memerlukan login ke akun kamu dan butuh waktu proses pengerjaan (tidak instan langsung masuk).',
  },
  {
    id: 'gamepass_dds_kilat',
    name: 'GP DDS',
    icon: 'Zap',
    badge: '10.00 - 22.00 WIB',
    color: 'from-cyan-500 to-blue-500',
    description: 'Gamepass Drag Drive Simulator Proses Cepat!',
  },
  {
    id: 'gamepass_cdid',
    name: 'GP CDID',
    icon: 'Gift',
    badge: 'KOIN INSTAN',
    color: 'from-blue-600 to-sky-700',
    description: 'Gamepass Car Driving Indonesia langsung masuk berupa gift ingame.',
  },
  {
    id: 'robux_instant',
    name: 'ROBUX INSTANT (VIA LOGIN)',
    icon: 'Coins',
    badge: '12.00 - 20.00 WIB',
    color: 'from-indigo-500 to-blue-700',
    description: 'Proses kilat langsung masuk to akun (Butuh username, password & backup code).',
  }
] as const;

export const PRICELIST_DATA: PricelistItem[] = [
  // ==================== JOKO ROBLOX ====================
  // Subcategory: Drag Drive Simulator (HARGA JOKI DDS - Update 09 Juli 2025)
  { id: 'joko_dds_350j', name: 'Joko DDS 350 Juta Cash', price: 25000, category: 'joko', subCategory: 'Drag Drive Simulator', itemType: 'cash' },
  { id: 'joko_dds_550j', name: 'Joko DDS 550 Juta Cash', price: 30000, category: 'joko', subCategory: 'Drag Drive Simulator', itemType: 'cash' },
  { id: 'joko_dds_700j', name: 'Joko DDS 700 Juta Cash', price: 40000, category: 'joko', subCategory: 'Drag Drive Simulator', itemType: 'cash' },
  { id: 'joko_dds_1m', name: 'Joko DDS 1 Miliar Cash', price: 60000, category: 'joko', subCategory: 'Drag Drive Simulator', itemType: 'cash' },
  { id: 'joko_dds_2m', name: 'Joko DDS 2 Miliar Cash', price: 110000, category: 'joko', subCategory: 'Drag Drive Simulator', itemType: 'cash' },
  { id: 'joko_dds_5m', name: 'Joko DDS 5 Miliar Cash', price: 234000, category: 'joko', subCategory: 'Drag Drive Simulator', itemType: 'cash' },

  // Subcategory: Car Driving Indonesia (HARGA JOKI CDID - Update 09 Juli 2025)
  { id: 'joko_cdid_50m', name: 'Joko CDID 50 Miliar Cash', price: 25000, category: 'joko', subCategory: 'Car Driving Indonesia', itemType: 'cash' },
  { id: 'joko_cdid_70m', name: 'Joko CDID 70 Miliar Cash', price: 30000, category: 'joko', subCategory: 'Car Driving Indonesia', itemType: 'cash' },
  { id: 'joko_cdid_110m', name: 'Joko CDID 110 Miliar Cash', price: 50000, category: 'joko', subCategory: 'Car Driving Indonesia', itemType: 'cash' },
  { id: 'joko_cdid_250m', name: 'Joko CDID 250 Miliar Cash', price: 120000, category: 'joko', subCategory: 'Car Driving Indonesia', itemType: 'cash' },
  { id: 'joko_cdid_500m', name: 'Joko CDID 500 Miliar Cash', price: 230000, category: 'joko', subCategory: 'Car Driving Indonesia', itemType: 'cash' },

  // Coming Soon
  { id: 'joko_de_soon', name: 'Driving Empire', price: 0, category: 'joko', subCategory: 'Driving Empire', isComingSoon: true },
  { id: 'joko_bei_soon', name: 'Bus Explore Indonesia', price: 0, category: 'joko', subCategory: 'Bus Explore Indonesia', isComingSoon: true },


  // ==================== GAMEPASS DDS ====================
  { id: 'gp_dds_kilat_cash_50j', name: 'DDS Cash 50 Juta (Gift)', price: 11000, category: 'gamepass_dds_kilat', itemType: 'cash' },
  { id: 'gp_dds_kilat_cash_100j', name: 'DDS Cash 100 Juta (Gift)', price: 17000, category: 'gamepass_dds_kilat', itemType: 'cash' },
  { id: 'gp_dds_kilat_cash_500j', name: 'DDS Cash 500 Juta (Gift)', price: 63000, category: 'gamepass_dds_kilat', itemType: 'cash' },
  { id: 'gp_dds_kilat_gp_police', name: 'DDS Police Pass', price: 25000, category: 'gamepass_dds_kilat', itemType: 'gp' },
  { id: 'gp_dds_kilat_gp_drag', name: 'DDS DragSpec', price: 19000, category: 'gamepass_dds_kilat', itemType: 'gp' },
  { id: 'gp_dds_kilat_gp_luxury', name: 'DDS Luxury Pass', price: 21000, category: 'gamepass_dds_kilat', itemType: 'gp' },
  { id: 'gp_dds_kilat_gp_custom_plate', name: 'DDS Custom Plate', price: 15000, category: 'gamepass_dds_kilat', itemType: 'gp' },
  { id: 'gp_dds_kilat_gp_prem_acc', name: 'DDS Premium Accessories', price: 12000, category: 'gamepass_dds_kilat', itemType: 'gp' },
  { id: 'gp_dds_kilat_gp_adv_paint', name: 'DDS Advance Paint', price: 12000, category: 'gamepass_dds_kilat', itemType: 'gp' },
  { id: 'gp_dds_kilat_gp_boombox', name: 'DDS Boombox Radio', price: 7000, category: 'gamepass_dds_kilat', itemType: 'gp' },
  { id: 'gp_dds_kilat_gp_suspension', name: 'DDS Suspension Pro', price: 7000, category: 'gamepass_dds_kilat', itemType: 'gp' },
  { id: 'gp_dds_kilat_gp_excl_rims', name: 'DDS Exclusive Rims', price: 14000, category: 'gamepass_dds_kilat', itemType: 'gp' },
  { id: 'gp_dds_kilat_gp_slot_unlock', name: 'DDS Slot Limit Unlocker', price: 15000, category: 'gamepass_dds_kilat', itemType: 'gp' },
  { id: 'gp_dds_kilat_gp_2x', name: 'DDS 2x Paycheck', price: 75000, category: 'gamepass_dds_kilat', itemType: 'gp' },


  // ==================== GAMEPASS CDID ====================
  { id: 'gp_cdid_luxury_house', name: 'CDID Luxury House', price: 10000, category: 'gamepass_cdid', itemType: 'gp' },
  { id: 'gp_cdid_add_car', name: 'CDID Add Ownable Car', price: 12000, category: 'gamepass_cdid', itemType: 'gp' },
  { id: 'gp_cdid_emergency', name: 'CDID Emergency Vehicle Pass', price: 15500, category: 'gamepass_cdid', itemType: 'gp' },
  { id: 'gp_cdid_retro', name: 'CDID Retro Pass', price: 18000, category: 'gamepass_cdid', itemType: 'gp' },
  { id: 'gp_cdid_rare', name: 'CDID Rare Imports', price: 20000, category: 'gamepass_cdid', itemType: 'gp' },
  { id: 'gp_cdid_adv_mod', name: 'CDID Adv Mod Pass', price: 25000, category: 'gamepass_cdid', itemType: 'gp' },
  { id: 'gp_cdid_luxury_car', name: 'CDID Luxury Car Pass', price: 26000, category: 'gamepass_cdid', itemType: 'gp' },
  { id: 'gp_cdid_2x_car', name: 'CDID 2x Add Ownable Car', price: 27000, category: 'gamepass_cdid', itemType: 'gp' },
  { id: 'gp_cdid_2x_pay', name: 'CDID 2x Paycheck / +50% Job', price: 37000, category: 'gamepass_cdid', itemType: 'gp' },


  // ==================== ROBUX SERVICE INSTANT ====================
  { id: 'robux_ins_320', name: '320 Rbx Instant', price: 64000, category: 'robux_instant', itemType: 'robux' },
  { id: 'robux_ins_500', name: '500 Rbx Instant', price: 79900, category: 'robux_instant', itemType: 'robux' },
  { id: 'robux_ins_1k', name: '1.000 (1k) Rbx Instant', price: 159000, category: 'robux_instant', itemType: 'robux' },
  { id: 'robux_ins_1_5k', name: '1.500 (1.5k) Rbx Instant', price: 239000, category: 'robux_instant', itemType: 'robux' },
  { id: 'robux_ins_2k', name: '2.000 (2k) Rbx Instant', price: 319000, category: 'robux_instant', itemType: 'robux' },
  { id: 'robux_ins_2_5k', name: '2.500 (2.5k) Rbx Instant', price: 398000, category: 'robux_instant', itemType: 'robux' },
  { id: 'robux_ins_3k', name: '3.000 (3k) Rbx Instant', price: 477000, category: 'robux_instant', itemType: 'robux' },
  { id: 'robux_ins_3_5k', name: '3.500 (3.5k) Rbx Instant', price: 557000, category: 'robux_instant', itemType: 'robux' },
  { id: 'robux_ins_4k', name: '4.000 (4k) Rbx Instant', price: 636000, category: 'robux_instant', itemType: 'robux' }
];
