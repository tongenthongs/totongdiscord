import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  ExternalLink, 
  Star, 
  Clock, 
  Zap, 
  Gift,
  Paintbrush,
  Car,
  Coins
} from 'lucide-react';
import { generateTestimonials } from '../testimonialsData';
import { generate1000Orders, generateNewRandomOrder, LiveOrder, getRelativeTimeInIndonesian } from '../ordersHistoryData';

interface LiveActivityProps {
  isLowEndMode: boolean;
  onShowToast: (message: string) => void;
}

export default function LiveActivity({ isLowEndMode }: LiveActivityProps) {
  // 0. Real-time ticker for relative timestamps
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 10000); // Update every 10 seconds
    return () => clearInterval(timer);
  }, []);

  // Helper to load user orders from localStorage
  const getUserOrders = (): LiveOrder[] => {
    try {
      const stored = localStorage.getItem('toko_entong_user_orders');
      if (stored) {
        const parsed = JSON.parse(stored);
        return parsed.map((o: any) => ({
          ...o,
          timestamp: new Date(o.timestamp)
        }));
      }
    } catch (e) {
      console.error(e);
    }
    return [];
  };

  // 1. Load Data
  const allTestimonials = useMemo(() => generateTestimonials(), []);
  const baseOrders = useMemo(() => generate1000Orders(), []);

  // 2. Local States
  const [currentTestiIndex, setCurrentTestiIndex] = useState(0);
  const [currentOrderIndex, setCurrentOrderIndex] = useState(0);
  const [liveOrders, setLiveOrders] = useState<LiveOrder[]>(() => {
    const userOrders = getUserOrders();
    return [...userOrders, ...baseOrders.slice(0, 30)];
  });

  // Listen to live transaction events from App.tsx
  useEffect(() => {
    const handleNewOrder = () => {
      const userOrders = getUserOrders();
      setLiveOrders([...userOrders, ...baseOrders.slice(0, 30)]);
      setCurrentOrderIndex(0); // Show the new order first
    };
    window.addEventListener('toko_entong_new_order', handleNewOrder);
    return () => window.removeEventListener('toko_entong_new_order', handleNewOrder);
  }, [baseOrders]);

  // 3. Testimonial Slideshow Navigation
  const nextTesti = () => {
    if (allTestimonials.length === 0) return;
    setCurrentTestiIndex((prev) => (prev + 1) % allTestimonials.length);
  };

  const prevTesti = () => {
    if (allTestimonials.length === 0) return;
    setCurrentTestiIndex((prev) => (prev - 1 + allTestimonials.length) % allTestimonials.length);
  };

  // 4. Order Slideshow Navigation
  const nextOrder = () => {
    if (liveOrders.length === 0) return;
    setCurrentOrderIndex((prev) => (prev + 1) % liveOrders.length);
  };

  const prevOrder = () => {
    if (liveOrders.length === 0) return;
    setCurrentOrderIndex((prev) => (prev - 1 + liveOrders.length) % liveOrders.length);
  };

  // Auto-play Testimonials (every 6 seconds)
  useEffect(() => {
    if (isLowEndMode) return;
    const interval = setInterval(() => {
      nextTesti();
    }, 6000);
    return () => clearInterval(interval);
  }, [isLowEndMode, allTestimonials.length]);

  // Auto-play Transactions (every 4.5 seconds)
  useEffect(() => {
    if (isLowEndMode) return;
    const interval = setInterval(() => {
      nextOrder();
    }, 4500);
    return () => clearInterval(interval);
  }, [isLowEndMode, liveOrders.length]);

  // 5. Simulated real-time new spawner to add fresh transactions
  useEffect(() => {
    const minDelay = isLowEndMode ? 8000 : 4000;
    const maxDelay = isLowEndMode ? 14000 : 7000;

    const spawnOrder = () => {
      // Check if current hour in WIB (Asia/Jakarta) is >= 22:00 or < 08:00
      const nowWib = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Jakarta" }));
      const wibHour = nowWib.getHours();

      if (wibHour >= 22 || wibHour < 8) {
        // Past 22:00 WIB, no new order histories are spawned
        const nextDelay = Math.floor(Math.random() * (maxDelay - minDelay + 1)) + minDelay;
        timerRef.current = setTimeout(spawnOrder, nextDelay);
        return;
      }

      const newOrder = generateNewRandomOrder();
      setLiveOrders((prev) => {
        const updated = [newOrder, ...prev];
        if (updated.length > 50) {
          return updated.slice(0, 50);
        }
        return updated;
      });

      const nextDelay = Math.floor(Math.random() * (maxDelay - minDelay + 1)) + minDelay;
      timerRef.current = setTimeout(spawnOrder, nextDelay);
    };

    const timerRef = { current: setTimeout(spawnOrder, 5000) };
    return () => clearTimeout(timerRef.current);
  }, [isLowEndMode]);

  const currentTesti = allTestimonials[currentTestiIndex];

  // Helper to obfuscate customer name for testimonials
  const obfuscateTestiName = (name: string): string => {
    if (!name) return 'inc***';
    const lower = name.toLowerCase();
    if (lower === 'amanda') return 'amd***';
    if (lower === 'alpha') return 'Alp***';
    if (name.length <= 3) return name + '***';
    return name.substring(0, 3) + '***';
  };

  // We show 4 consecutive cards on desktop, 3 on tablet/laptop, 2 on sm, 1 on xs
  const activeTestisToShow = useMemo(() => {
    if (allTestimonials.length === 0) return [];
    const idx1 = currentTestiIndex % allTestimonials.length;
    const idx2 = (currentTestiIndex + 1) % allTestimonials.length;
    const idx3 = (currentTestiIndex + 2) % allTestimonials.length;
    const idx4 = (currentTestiIndex + 3) % allTestimonials.length;
    return [
      allTestimonials[idx1],
      allTestimonials[idx2],
      allTestimonials[idx3],
      allTestimonials[idx4]
    ];
  }, [allTestimonials, currentTestiIndex]);

  // We show 3 consecutive cards on desktop, 2 on tablet, and 1 on mobile
  const activeOrdersToShow = useMemo(() => {
    if (liveOrders.length === 0) return [];
    const idx1 = currentOrderIndex % liveOrders.length;
    const idx2 = (currentOrderIndex + 1) % liveOrders.length;
    const idx3 = (currentOrderIndex + 2) % liveOrders.length;
    return [liveOrders[idx1], liveOrders[idx2], liveOrders[idx3]];
  }, [liveOrders, currentOrderIndex]);

  return (
    <div className="space-y-16">
      
      {/* SECTION 1: TRANSAKSI SUKSES TERBARU */}
      <div className="space-y-6">
        {/* Simple centered title */}
        <div className="text-center">
          <h2 className="text-lg font-bold text-slate-100 uppercase tracking-wider">
            Transaksi Sukses Terbaru
          </h2>
        </div>

        {/* 3 columns of cards */}
        <div className="relative min-h-[160px] flex flex-col justify-center">
          {activeOrdersToShow.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <AnimatePresence mode="popLayout">
                {activeOrdersToShow.map((order, idx) => {
                  if (!order) return null;
                  
                  // Responsive visibility:
                  // idx === 0: always show
                  // idx === 1: show on sm and larger
                  // idx === 2: show on lg and larger
                  let responsiveClass = "flex";
                  if (idx === 1) responsiveClass = "hidden sm:flex";
                  if (idx === 2) responsiveClass = "hidden lg:flex";

                  return (
                    <motion.div
                      key={`${order.id}-${idx}`}
                      initial={{ opacity: 0, scale: 0.95, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className={`${responsiveClass} border border-[#161a24] bg-[#0c101b]/90 rounded-2xl p-5 flex flex-col justify-between min-h-[160px] hover:border-slate-800 transition-all duration-300 relative group`}
                    >
                      {/* Card Top */}
                      <div className="flex items-center gap-2 mb-4 shrink-0">
                        <div className={`w-8 h-8 rounded-full ${order.avatarBg || 'bg-slate-800'} flex items-center justify-center text-slate-200 font-extrabold text-[11px] uppercase shrink-0`}>
                          {order.initial || 'U'}
                        </div>
                        <div className="min-w-0 flex items-center gap-1">
                          <span className="text-xs font-black text-slate-200 truncate max-w-[80px] sm:max-w-[100px]">
                            {order.buyerName}
                          </span>
                          <span className="text-[10px] text-slate-400 font-medium whitespace-nowrap">
                            baru aja beli
                          </span>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="flex items-center gap-3 py-1 flex-1">
                        {/* Left Icon based on purchase category */}
                        {order.category === 'robux_instant' ? (
                          <div className="w-12 h-12 rounded-xl bg-rose-600/10 border border-rose-500/25 flex items-center justify-center shrink-0">
                            <div className="w-6 h-6 bg-rose-600 rotate-12 relative flex items-center justify-center rounded">
                              <div className="w-2 h-2 bg-[#0c101b] -rotate-12 rounded-sm" />
                            </div>
                          </div>
                        ) : order.category === 'joko' ? (
                          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center shrink-0">
                            <Zap className="w-6 h-6 text-amber-400 animate-pulse" />
                          </div>
                        ) : (
                          <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center shrink-0">
                            <Gift className="w-6 h-6 text-cyan-400" />
                          </div>
                        )}

                        {/* Text on the Right */}
                        <div className="min-w-0">
                          <h4 className="text-sm font-black text-white truncate leading-tight group-hover:text-cyan-400 transition-colors">
                            {order.productName}
                          </h4>
                          <p className="text-[10px] text-slate-500 truncate mt-0.5 font-medium uppercase tracking-wider">
                            {order.categoryName}
                          </p>
                        </div>
                      </div>

                      {/* Card Footer */}
                      <div className="flex items-center justify-between gap-2 mt-4 pt-3 border-t border-slate-900/60 shrink-0">
                        <span className="text-sm font-black text-[#ff2a2a] tracking-wide">
                          {order.price}
                        </span>
                        <div className="flex items-center gap-1 text-[10px] text-slate-500 font-mono">
                          <Clock className="w-3.5 h-3.5 text-slate-600" />
                          <span>{getRelativeTimeInIndonesian(order.timestamp, now)}</span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          ) : (
            <div className="text-center py-8 text-slate-500 text-xs">
              Tidak ada riwayat transaksi.
            </div>
          )}
        </div>

        {/* Small Navigation Controls for Orders */}
        {liveOrders.length > 0 && (
          <div className="flex items-center justify-center gap-4 pt-1">
            <button
              onClick={prevOrder}
              className="p-1 rounded-lg bg-[#070b14] border border-slate-900 hover:bg-slate-900 text-slate-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Transaksi Sebelumnya"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <div className="flex items-center gap-1">
              {[...Array(Math.min(5, liveOrders.length))].map((_, i) => {
                const relativeIdx = Math.max(0, Math.min(liveOrders.length - 5, currentOrderIndex - 2)) + i;
                if (relativeIdx >= liveOrders.length) return null;
                return (
                  <button
                    key={i}
                    onClick={() => setCurrentOrderIndex(relativeIdx)}
                    className={`w-1.5 h-1.5 rounded-full transition-all ${
                      currentOrderIndex === relativeIdx ? 'bg-emerald-500 w-3' : 'bg-slate-800 hover:bg-slate-700'
                    }`}
                  />
                );
              })}
            </div>
            <button
              onClick={nextOrder}
              className="p-1 rounded-lg bg-[#070b14] border border-slate-900 hover:bg-slate-900 text-slate-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Transaksi Selanjutnya"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* SECTION 2: TESTIMONI PELANGGAN */}
      <div className="space-y-6 w-full">
        {/* Simple centered title */}
        <div className="text-center">
          <h2 className="text-lg font-bold text-slate-100 uppercase tracking-wider">
            Testimoni Pelanggan
          </h2>
        </div>

        {/* 4 columns of cards resembling the screenshot */}
        <div className="relative min-h-[185px] flex flex-col justify-center">
          {activeTestisToShow.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              <AnimatePresence mode="popLayout">
                {activeTestisToShow.map((testi, idx) => {
                  if (!testi) return null;
                  
                  // Responsive visibility:
                  // idx === 0: always show
                  // idx === 1: show on sm and larger
                  // idx === 2: show on md and larger
                  // idx === 3: show on lg and larger
                  let responsiveClass = "flex";
                  if (idx === 1) responsiveClass = "hidden sm:flex";
                  if (idx === 2) responsiveClass = "hidden md:flex";
                  if (idx === 3) responsiveClass = "hidden lg:flex";

                  return (
                    <motion.div
                      key={`${testi.id}-${idx}`}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      className={`${responsiveClass} border border-[#161a24] bg-[#0c101b]/90 rounded-2xl p-4 flex flex-col justify-between min-h-[220px] w-full text-slate-100 hover:border-slate-800 transition-all duration-300 relative group`}
                    >
                      <div className="w-full text-left">
                        {/* Name (bold, text-slate-100) */}
                        <div className="font-extrabold text-slate-100 text-sm tracking-tight group-hover:text-cyan-400 transition-colors">
                          {obfuscateTestiName(testi.name)}
                        </div>
                        
                        {/* Review text */}
                        <div className="text-slate-400 text-xs font-medium mt-2 leading-relaxed min-h-[48px] line-clamp-3">
                          {testi.review || ""}
                        </div>
                      </div>

                      <div className="w-full">
                        {/* Dashed line */}
                        <div className="border-t border-dashed border-[#161a24] my-3" />

                        {/* Stars & Date */}
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-0.5">
                            {[...Array(5)].map((_, i) => {
                              const isFilled = i < testi.stars;
                              return (
                                <Star 
                                  key={i} 
                                  className={`w-3.5 h-3.5 ${
                                    isFilled 
                                      ? 'fill-amber-400 stroke-amber-400' 
                                      : 'fill-transparent stroke-slate-700'
                                  }`} 
                                />
                              );
                            })}
                          </div>
                          <span className="text-[10px] text-slate-500 font-medium font-mono">
                            {testi.date}
                          </span>
                        </div>

                        {/* Tag badge: kilat */}
                        <div className="mt-3 flex">
                          <span className="bg-[#111622] text-cyan-400 border border-cyan-500/10 text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                            {testi.badgeText || "kilat"}
                          </span>
                        </div>

                        {/* Product row */}
                        <div className="flex items-center gap-2 mt-3 pt-2 border-t border-[#161a24]">
                          {testi.category === 'paint' ? (
                            <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center shrink-0">
                              <Paintbrush className="w-4 h-4 text-sky-400" />
                            </div>
                          ) : testi.category === 'drag' ? (
                            <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center shrink-0">
                              <Car className="w-4 h-4 text-orange-400" />
                            </div>
                          ) : testi.category === 'cash' ? (
                            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                              <Coins className="w-4 h-4 text-emerald-400" />
                            </div>
                          ) : (
                            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0">
                              <Zap className="w-4 h-4 text-indigo-400" />
                            </div>
                          )}
                          <span className="text-xs font-semibold text-slate-200 truncate text-left group-hover:text-cyan-300 transition-colors">
                            {testi.productName || testi.service}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          ) : (
            <div className="text-center py-8 text-slate-500 text-xs">
              Tidak ada testimoni tersedia.
            </div>
          )}
        </div>

        {/* Small Navigation Controls for Testimonials */}
        {allTestimonials.length > 0 && (
          <div className="flex items-center justify-center gap-4 pt-1">
            <button
              onClick={prevTesti}
              className="p-1 rounded-lg bg-[#070b14] border border-slate-900 hover:bg-slate-900 text-slate-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Testimoni Sebelumnya"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <div className="flex items-center gap-1">
              {[...Array(Math.min(5, allTestimonials.length))].map((_, i) => {
                const relativeIdx = Math.max(0, Math.min(allTestimonials.length - 5, currentTestiIndex - 2)) + i;
                if (relativeIdx >= allTestimonials.length) return null;
                return (
                  <button
                    key={i}
                    onClick={() => setCurrentTestiIndex(relativeIdx)}
                    className={`w-1.5 h-1.5 rounded-full transition-all ${
                      currentTestiIndex === relativeIdx ? 'bg-pink-500 w-3' : 'bg-slate-800 hover:bg-slate-700'
                    }`}
                  />
                );
              })}
            </div>
            <button
              onClick={nextTesti}
              className="p-1 rounded-lg bg-[#070b14] border border-slate-900 hover:bg-slate-900 text-slate-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Testimoni Selanjutnya"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

    </div>
  );
}
