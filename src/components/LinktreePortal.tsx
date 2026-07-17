import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Globe, 
  ExternalLink, 
  ChevronRight, 
  Clock,
  Star,
  ShieldCheck,
  Sparkles,
  X,
  MessageSquare,
  MonitorPlay,
  HelpCircle
} from 'lucide-react';

interface LinktreePortalProps {
  isLowEndMode: boolean;
  isShopOpen: boolean;
  logoBoyPeci: string;
  onEnterStore: () => void;
  onShowToast: (message: string) => void;
}

const TESTIMONIALS = [
  {
    username: '@robloxian.adit',
    rating: 5,
    text: 'Joki CDID Cash 50 Miliar diproses cepet banget, gak sampai sejam akun saya udah nambah koinnya! Rekomendasi banget.',
    service: 'Joko CDID Cash'
  },
  {
    username: '@budi_gaming99',
    rating: 5,
    text: 'Beli Gamepass CDID Luxury Car Pass & Rare Imports instan langsung masuk lewat gift ingame, termurah se-Indonesia.',
    service: 'GP CDID Gift'
  },
  {
    username: '@fanya.sweet',
    rating: 5,
    text: 'Robux Instant 1.000 Rbx aman banget langsung masuk ke akun saya. Admin ramah dan sabar jelasin. Mantap!',
    service: 'Robux Instant'
  }
];

export default function LinktreePortal({
  isLowEndMode,
  isShopOpen,
  logoBoyPeci,
  onEnterStore,
  onShowToast
}: LinktreePortalProps) {
  const [showTutorialModal, setShowTutorialModal] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.99 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.99, y: -20 }}
      transition={{ duration: 0.4 }}
      className="w-full min-h-screen flex flex-col items-center justify-center py-4 sm:py-12 px-4 relative z-10"
    >
      {/* Responsive Glassmorphism Box */}
      <div className="w-full max-w-md md:max-w-4xl lg:max-w-5xl xl:max-w-6xl border border-white/10 bg-slate-950/40 backdrop-blur-2xl p-5 xs:p-6 sm:p-8 md:p-10 lg:p-12 rounded-[28px] sm:rounded-[36px] shadow-[0_24px_64px_rgba(0,0,0,0.6)] hover:border-white/20 hover:shadow-[0_24px_80px_rgba(0,210,255,0.12)] transition-all duration-500 relative overflow-hidden flex flex-col">
        {/* Glowing top line decorator with glass shine */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#00d2ff] via-[#5865F2] to-purple-600" />
        
        {/* Main Content Layout Grid */}
        <div className="w-full md:grid md:grid-cols-12 md:gap-8 lg:gap-12 items-center">
          
          {/* LEFT PANEL: Logo, Brand Info & Status */}
          <div className="md:col-span-5 flex flex-col items-center md:items-start md:text-left pb-6 md:pb-0 md:border-r md:border-white/10 md:pr-8 lg:pr-12">
            
            {/* Online Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-[10px] sm:text-xs font-extrabold text-emerald-400 mb-5 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              ONLINE - PROSES INSTAN ⚡
            </div>

            {/* Shop Hours Status Warning (if closed) */}
            {!isShopOpen && (
              <div className="w-full bg-amber-500/10 border border-amber-500/20 rounded-2xl p-3 text-amber-300 text-[11px] font-bold leading-relaxed mb-5 flex gap-2.5 items-center justify-center md:justify-start">
                <Clock className="w-4 h-4 text-amber-400 shrink-0 animate-pulse" />
                <span>Toko Tutup (Buka 09.00 - 23.00 WIB) • Tetap Bisa Order Web!</span>
              </div>
            )}

            {/* Glowing Interactive Logo */}
            <div className="relative group mb-5">
              <div className="absolute inset-0 bg-gradient-to-r from-[#00d2ff] via-[#5865F2] to-purple-600 rounded-[28px] blur-md opacity-75 group-hover:opacity-100 transition-opacity duration-500 animate-pulse" />
              <img 
                src={logoBoyPeci} 
                alt="Toko Entong Logo" 
                className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-[24px] sm:rounded-[28px] object-cover relative z-10 border-2 border-slate-950 shadow-2xl transition-transform duration-500 group-hover:scale-105" 
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Website Title & Slogan */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight mb-2 flex items-center gap-2">
              Toko Entong <span className="text-[#00d2ff] neon-text-blue font-black">Store</span>
            </h1>
            
            <p className="text-xs sm:text-sm text-slate-400 font-medium leading-relaxed mb-6 max-w-xs">
              Pusat Joki Roblox & Gift Gamepass Terpercaya, Paling Murah & Proses Otomatis Tercepat Se-Indonesia! ⚡
            </p>

            {/* Trust Badges */}
            <div className="hidden md:flex flex-col gap-3 w-full border-t border-white/5 pt-5">
              <div className="flex items-center gap-2.5 text-xs font-bold text-slate-300">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>GARANSI 100% LEGAL & AMAN</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-bold text-slate-300">
                <Sparkles className="w-5 h-5 text-pink-400 shrink-0 animate-pulse" />
                <span>RIBUAN TESTIMONI PELANGGAN</span>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL: Quick Portal Buttons & Testimonials Section */}
          <div className="md:col-span-7 flex flex-col justify-center space-y-4 pt-6 md:pt-0 border-t md:border-t-0 border-white/10 lg:pl-4">
            
            <p className="text-[10px] lg:text-xs text-slate-500 font-black tracking-widest uppercase text-center md:text-left">
              PILIH METODE TRANSAKSI ANDA:
            </p>

            {/* PORTAL ACTIONS */}
            <div className="space-y-3">
              {/* METHOD 1: DISCORD (NEW MAIN METHOD) */}
              <a
                href="https://discord.gg/P4rWrF5rF"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full group relative overflow-hidden rounded-2xl p-4 bg-gradient-to-r from-[#5865F2]/20 via-[#5865F2]/10 to-[#5865F2]/20 hover:from-[#5865F2]/30 hover:via-[#5865F2]/20 hover:to-[#5865F2]/30 border border-[#5865F2]/30 hover:border-[#5865F2]/60 transition-all duration-300 transform hover:-translate-y-0.5 active:scale-98 cursor-pointer flex items-center justify-between gap-3 text-left shadow-[0_0_20px_rgba(88,101,242,0.15)]"
              >
                <div className="flex items-center gap-3 relative z-10">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#5865F2]/20 border border-[#5865F2]/40 flex items-center justify-center shrink-0">
                    <MessageSquare className="w-5 h-5 text-[#5865F2] animate-pulse" />
                  </div>
                  <div>
                    <span className="block text-xs sm:text-sm font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                      Join Discord Server
                      <span className="text-[8px] font-black bg-[#5865F2] text-white px-1.5 py-0.5 rounded uppercase tracking-wider animate-pulse">
                        TEMPAT ORDER UTAMA 🎮
                      </span>
                    </span>
                    <span className="block text-[9px] sm:text-[10px] text-[#5865F2] font-semibold mt-0.5 brightness-150">
                      Seluruh proses transaksi & tanya jawab pindah ke Discord! ⚡
                    </span>
                  </div>
                </div>
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-900/60 border border-[#5865F2]/30 flex items-center justify-center shrink-0 text-[#5865F2] group-hover:text-white group-hover:bg-[#5865F2] transition-colors">
                  <ExternalLink className="w-4 h-4" />
                </div>
              </a>

              {/* METHOD 2: WEB DIRECT ORDER */}
              <button
                onClick={onEnterStore}
                className="w-full group relative overflow-hidden rounded-2xl p-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-pink-500/40 transition-all duration-300 transform hover:-translate-y-0.5 active:scale-98 cursor-pointer flex items-center justify-between gap-3 text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Globe className="w-5 h-5 text-pink-400" />
                  </div>
                  <div>
                    <span className="block text-xs sm:text-sm font-black text-white uppercase tracking-wider">
                      Cek Harga / Katalog Web
                    </span>
                    <span className="block text-[9px] sm:text-[10px] text-slate-400 font-semibold mt-0.5">
                      Lihat daftar layanan dan harga lengkap sebelum order 💻
                    </span>
                  </div>
                </div>
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-900/60 border border-white/10 flex items-center justify-center shrink-0 text-slate-400 group-hover:text-pink-400 transition-colors">
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>

              {/* METHOD 3: DISCORD TUTORIAL */}
              <button
                onClick={() => setShowTutorialModal(true)}
                className="w-full group relative overflow-hidden rounded-2xl p-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-emerald-500/30 transition-all duration-300 transform hover:-translate-y-0.5 active:scale-98 flex items-center justify-between gap-3 text-left cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 group-hover:scale-105 transition-transform shrink-0">
                    <MonitorPlay className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs sm:text-sm font-black text-white uppercase tracking-wider">
                      Cara Download & Join Discord
                    </span>
                    <span className="block text-[9px] sm:text-[10px] text-emerald-400/80 font-extrabold mt-0.5 flex items-center gap-1 uppercase">
                      PANDUAN UNTUK PEMULA & ANAK-ANAK 👶
                    </span>
                  </div>
                </div>
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-900/60 border border-white/10 flex items-center justify-center shrink-0 text-slate-400 group-hover:text-emerald-500 transition-colors">
                  <HelpCircle className="w-4 h-4" />
                </div>
              </button>
            </div>

            {/* CUSTOMER TESTIMONIALS SECTION */}
            <div className="pt-4 border-t border-white/5 w-full">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] sm:text-xs font-black uppercase text-pink-400 tracking-wider flex items-center gap-2">
                  <span className="flex text-amber-400 text-xs sm:text-sm">★ ★ ★ ★ ★</span>
                  Testimoni Pelanggan
                </span>
                <a 
                  href="https://discord.gg/P4rWrF5rF"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[9px] sm:text-[10px] font-extrabold text-slate-400 hover:text-[#5865F2] transition-colors uppercase tracking-widest flex items-center gap-1 shrink-0"
                >
                  Lihat di Discord ↗
                </a>
              </div>
              
              {/* Mobile Friendly Responsive Container */}
              <div 
                className="flex md:grid md:grid-cols-3 gap-3 overflow-x-auto snap-x snap-mandatory pb-3 md:pb-0 scrollbar-none"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {TESTIMONIALS.map((t, idx) => (
                  <div 
                    key={idx} 
                    className="min-w-[85%] xs:min-w-[75%] md:min-w-0 snap-center p-3.5 bg-white/[0.03] border border-white/5 rounded-xl text-left flex flex-col justify-between hover:border-white/10 hover:bg-white/[0.05] transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1 mb-1.5">
                        <span className="text-[10px] font-extrabold text-slate-200 truncate max-w-[120px]">
                          {t.username}
                        </span>
                        <div className="flex text-[8px] sm:text-[9px] text-amber-400 gap-0.5 shrink-0">
                          {Array.from({ length: t.rating }).map((_, i) => (
                            <Star key={i} className="w-2.5 h-2.5 fill-current" />
                          ))}
                        </div>
                      </div>
                      <p className="text-[10px] sm:text-[11px] text-slate-400 leading-normal font-medium italic">
                        "{t.text}"
                      </p>
                    </div>
                    <span className="text-[8px] sm:text-[9px] font-bold text-[#00d2ff] bg-[#00d2ff]/10 border border-[#00d2ff]/20 px-1.5 py-0.5 rounded mt-2.5 inline-block w-fit uppercase shrink-0">
                      {t.service}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Linktree Footer */}
        <footer className="mt-6 pt-4 border-t border-white/5 w-full text-center">
          <p className="text-[8px] sm:text-[9px] text-slate-500 font-extrabold uppercase tracking-widest leading-relaxed">
            🔒 AMAN • ⚡ CEPAT • ⭐ TERPERCAYA • SEJAK 2024
          </p>
        </footer>
      </div>

      {/* DISCORD TUTORIAL MODAL */}
      <AnimatePresence>
        {showTutorialModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop Blur overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowTutorialModal(false)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-lg bg-slate-900/90 border border-[#5865F2]/30 rounded-3xl p-6 shadow-[0_20px_50px_rgba(88,101,242,0.15)] backdrop-blur-xl z-10 overflow-hidden text-left"
            >
              {/* Glowing Top Line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#5865F2] to-[#00d2ff]" />

              {/* Close Button */}
              <button 
                onClick={() => setShowTutorialModal(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 hover:bg-white/5 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header */}
              <div className="flex items-center gap-3 mb-5 border-b border-white/5 pb-4">
                <div className="w-10 h-10 rounded-xl bg-[#5865F2]/20 border border-[#5865F2]/40 flex items-center justify-center text-[#5865F2] shrink-0">
                  <MonitorPlay className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-black text-white uppercase tracking-wider">
                    Panduan Discord
                  </h3>
                  <p className="text-[10px] sm:text-xs text-[#5865F2] font-bold brightness-150">
                    Cara mudah order lewat Discord!
                  </p>
                </div>
              </div>

              {/* Tutorial Steps */}
              <div className="space-y-4 mb-6">
                
                {/* Step 1 */}
                <div className="flex gap-3 items-start p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                  <div className="w-6 h-6 rounded-full bg-[#5865F2] text-white flex items-center justify-center shrink-0 mt-0.5 font-black text-xs shadow-md">
                    1
                  </div>
                  <div>
                    <span className="block text-xs sm:text-sm font-black text-[#5865F2] uppercase tracking-wide brightness-150 mb-1">
                      Download Aplikasi Discord
                    </span>
                    <span className="block text-[11px] sm:text-xs text-slate-300 font-medium leading-relaxed">
                      Buka PlayStore (Android) atau AppStore (iPhone/iPad). Cari aplikasi bernama <strong>"Discord"</strong> yang logonya warna biru. Klik <strong>Install/Download</strong>.
                    </span>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="flex gap-3 items-start p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                  <div className="w-6 h-6 rounded-full bg-[#5865F2] text-white flex items-center justify-center shrink-0 mt-0.5 font-black text-xs shadow-md">
                    2
                  </div>
                  <div>
                    <span className="block text-xs sm:text-sm font-black text-[#5865F2] uppercase tracking-wide brightness-150 mb-1">
                      Buat Akun / Register
                    </span>
                    <span className="block text-[11px] sm:text-xs text-slate-300 font-medium leading-relaxed">
                      Buka aplikasi Discord, pilih <strong>Register / Daftar</strong>. Masukkan nama kamu, umur, email, dan buat password. Selesaikan sampai masuk ke halaman utama.
                    </span>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="flex gap-3 items-start p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                  <div className="w-6 h-6 rounded-full bg-[#5865F2] text-white flex items-center justify-center shrink-0 mt-0.5 font-black text-xs shadow-md">
                    3
                  </div>
                  <div>
                    <span className="block text-xs sm:text-sm font-black text-[#5865F2] uppercase tracking-wide brightness-150 mb-1">
                      Klik Link Invite Server Kami
                    </span>
                    <span className="block text-[11px] sm:text-xs text-slate-300 font-medium leading-relaxed">
                      Kembali ke website ini, dan klik tombol <strong>"Join Discord Server"</strong> di halaman depan. Nanti akan otomatis masuk ke server Toko Entong!
                    </span>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="flex gap-3 items-start p-3 bg-white/[0.02] border border-white/5 rounded-xl border-l-2 border-l-pink-500">
                  <div className="w-6 h-6 rounded-full bg-pink-500 text-white flex items-center justify-center shrink-0 mt-0.5 font-black text-xs shadow-md">
                    4
                  </div>
                  <div>
                    <span className="block text-xs sm:text-sm font-black text-pink-400 uppercase tracking-wide mb-1">
                      Buka Tiket Untuk Order
                    </span>
                    <span className="block text-[11px] sm:text-xs text-slate-300 font-medium leading-relaxed">
                      Setelah masuk, cari ruangan/channel bernama <strong>#💬・buat-tiket-order</strong> lalu pencet tombol buat tiket untuk chat langsung sama admin!
                    </span>
                  </div>
                </div>

              </div>

              {/* Modal Buttons */}
              <button
                onClick={() => setShowTutorialModal(false)}
                className="w-full py-3.5 px-4 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-xl active:scale-95 transition-all uppercase tracking-wider border border-white/10 cursor-pointer text-center"
              >
                Saya Mengerti, Tutup Panduan
              </button>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

