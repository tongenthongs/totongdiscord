/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Zap,
  Clock,
  Gift,
  Coins,
  Calendar,
  Search,
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  X,
  MessageSquare,
  AlertTriangle,
  CheckCircle,
  Eye,
  EyeOff,
  Home,
  ShieldCheck,
  MessageSquare, MonitorPlay,
  Smartphone,
  User,
  Key,
  DollarSign,
  Menu,
  ChevronRight,
  ChevronLeft,
  Info,
  Check,
  HelpCircle,
  Share2,
  Globe,
  Copy,
  ExternalLink,
  GraduationCap
} from 'lucide-react';
import { PRICELIST_DATA, CATEGORIES_CONFIG } from './data';
import { PricelistItem, CartItem, ServiceCategory, CheckoutFormData } from './types';
import logoBoyPeci from './assets/images/logo_boy_peci_1782820877848.jpg';
import LiveActivity from './components/LiveActivity';
import LinktreePortal from './components/LinktreePortal';

export default function App() {
  // Store States
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('joko');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'form'>('cart');
  const [showPassword, setShowPassword] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showJokiWarning, setShowJokiWarning] = useState(false);
  const [showJokiRulesModal, setShowJokiRulesModal] = useState(false);
  const [showRobuxWarningModal, setShowRobuxWarningModal] = useState(false);
  const [showRefundModal, setShowRefundModal] = useState(false);
  const [isLowEndMode, setIsLowEndMode] = useState<boolean>(() => {
    return localStorage.getItem('low_end_mode') === 'true';
  });
  const [showShopClosedModal, setShowShopClosedModal] = useState(false);
  const [hasDismissedClosedModal, setHasDismissedClosedModal] = useState(false);
  const [showTutorialModal, setShowTutorialModal] = useState(false);
  const [showDiscordModal, setShowDiscordModal] = useState(false);
  const [generatedOrderText, setGeneratedOrderText] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const [showLinktree, setShowLinktree] = useState(true);

  // Toggle Performance Mode
  const toggleLowEndMode = () => {
    const newValue = !isLowEndMode;
    setIsLowEndMode(newValue);
    localStorage.setItem('low_end_mode', String(newValue));
    setToastMessage(newValue ? '⚡ Mode Hemat diaktifkan (Performa Maksimal!)' : '✨ Mode Normal diaktifkan');
  };

  // Memo for Joki execution estimations
  const jokiItemsEstimations = useMemo(() => {
    const items = cart.filter(cartItem => cartItem.item.category === 'joko' && !cartItem.item.isComingSoon);
    return items.map(cartItem => {
      let estimation = 'Menyesuaikan';
      const id = cartItem.item.id;
      if (id === 'joko_dds_350j') estimation = '1 Hari';
      else if (id === 'joko_dds_550j') estimation = '3-4 Hari';
      else if (id === 'joko_dds_700j') estimation = '4 Hari';
      else if (id === 'joko_dds_1m') estimation = '5-6 Hari';
      else if (id === 'joko_dds_2m') estimation = '7-8 Hari';
      else if (id === 'joko_dds_5m') estimation = '12-14 Hari';
      else if (id === 'joko_cdid_50m') estimation = '1 Hari';
      else if (id === 'joko_cdid_70m') estimation = '2 Hari';
      else if (id === 'joko_cdid_110m') estimation = '4-5 Hari';
      else if (id === 'joko_cdid_250m') estimation = '8-9 Hari';
      else if (id === 'joko_cdid_500m') estimation = '14 Hari';

      return {
        name: cartItem.item.name,
        quantity: cartItem.quantity,
        estimation
      };
    });
  }, [cart]);

  // Form States
  const [formData, setFormData] = useState<CheckoutFormData>({
    usernameRoblox: '',
    passwordRoblox: '',
    uangSekarang: '',
    usernameDiscord: '',
  });

  // Form validation errors state
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Auto-dismiss toast
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        setToastMessage(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  // Offset to synchronize client time with server/network time
  const [timeOffset, setTimeOffset] = useState<number>(0);
  const [isTimeSynced, setIsTimeSynced] = useState<boolean>(false);

  // Synchronize with public NTP/World Time APIs or Origin Server Header
  useEffect(() => {
    const syncTime = async () => {
      // Try 1: WorldTimeAPI (timezone-specific, returns accurate unixtime)
      try {
        const start = Date.now();
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3500);
        
        const res = await fetch('https://worldtimeapi.org/api/timezone/Asia/Jakarta', { signal: controller.signal });
        clearTimeout(timeoutId);
        
        if (res.ok) {
          const data = await res.json();
          const latency = (Date.now() - start) / 2;
          const serverTimeMs = (data.unixtime * 1000) + latency;
          const offset = serverTimeMs - Date.now();
          setTimeOffset(offset);
          setIsTimeSynced(true);
          console.log(`[TimeSync] Synced with WorldTimeAPI. Offset: ${offset}ms`);
          return;
        }
      } catch (err) {
        console.warn('[TimeSync] WorldTimeAPI failed, trying fallback...', err);
      }

      // Try 2: Same-origin fetch (Read the Date header from response headers)
      try {
        const start = Date.now();
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3500);
        
        const res = await fetch('/', { method: 'HEAD', signal: controller.signal });
        clearTimeout(timeoutId);
        
        const dateHeader = res.headers.get('date');
        if (dateHeader) {
          const latency = (Date.now() - start) / 2;
          const serverTimeMs = new Date(dateHeader).getTime() + latency;
          const offset = serverTimeMs - Date.now();
          setTimeOffset(offset);
          setIsTimeSynced(true);
          console.log(`[TimeSync] Synced with Origin Server Header. Offset: ${offset}ms`);
          return;
        }
      } catch (err) {
        console.warn('[TimeSync] Origin Server sync failed, trying fallback...', err);
      }

      // Try 3: TimeAPI.io (Alternative public API)
      try {
        const start = Date.now();
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3500);
        
        const res = await fetch('https://timeapi.io/api/Time/current/zone?timeZone=Asia/Jakarta', { signal: controller.signal });
        clearTimeout(timeoutId);
        
        if (res.ok) {
          const data = await res.json();
          const latency = (Date.now() - start) / 2;
          const serverTimeMs = new Date(data.dateTime).getTime() + latency;
          const offset = serverTimeMs - Date.now();
          setTimeOffset(offset);
          setIsTimeSynced(true);
          console.log('[TimeSync] Synced with TimeAPI.io. Offset:', offset);
          return;
        }
      } catch (err) {
        console.warn('[TimeSync] TimeAPI.io failed.', err);
      }
    };

    syncTime();
    // Re-sync every 5 minutes to stay accurate
    const syncInterval = setInterval(syncTime, 5 * 60 * 1000);
    return () => clearInterval(syncInterval);
  }, []);

  // Real-time WIB clock state
  const [wibTime, setWibTime] = useState<Date>(() => {
    const d = new Date();
    const utc = d.getTime() + (d.getTimezoneOffset() * 60000);
    return new Date(utc + (3600000 * 7));
  });

  // Keep WIB clock updated
  useEffect(() => {
    const updateClock = () => {
      const syncTimeMs = Date.now() + timeOffset;
      const syncDate = new Date(syncTimeMs);
      const utc = syncDate.getTime() + (syncDate.getTimezoneOffset() * 60000);
      const currentWib = new Date(utc + (3600000 * 7));
      setWibTime(currentWib);
    };

    // Run initially
    updateClock();

    // Update every second for smooth, real-time sync
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, [timeOffset]);

  // TikTok follower counter simulator
  const [tiktokFollowers, setTiktokFollowers] = useState(21345);
  useEffect(() => {
    const interval = setInterval(() => {
      setTiktokFollowers(prev => prev < 50000 ? prev + Math.floor(Math.random() * 3) : prev);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const isShopOpen = useMemo(() => {
    const hours = wibTime.getHours();
    return hours >= 9 && hours < 23;
  }, [wibTime]);

  // Show shop closed modal once when shop is closed, if not already dismissed (Disabled per user request)
  useEffect(() => {
    setShowShopClosedModal(false);
  }, [isShopOpen, hasDismissedClosedModal]);

  const isDDSOpen = useMemo(() => {
    const hours = wibTime.getHours();
    return hours >= 10 && hours < 22;
  }, [wibTime]);

  const isRobuxInstantOpen = useMemo(() => {
    const hours = wibTime.getHours();
    return hours >= 12 && hours < 20;
  }, [wibTime]);

  const isFlashSaleActive = useMemo(() => {
    const hours = wibTime.getHours();
    const minutes = wibTime.getMinutes();
    return hours === 9 && minutes >= 0 && minutes < 30;
  }, [wibTime]);

  const isFlashSaleVisible = useMemo(() => {
    const hours = wibTime.getHours();
    const minutes = wibTime.getMinutes();
    // Munculkan hanya pada jam 08.00 WIB s/d 09.30 WIB (selesai flash sale)
    return (hours === 8) || (hours === 9 && minutes < 30);
  }, [wibTime]);

  const flashSaleCountdown = useMemo(() => {
    const hours = wibTime.getHours();
    const minutes = wibTime.getMinutes();
    const seconds = wibTime.getSeconds();

    if (hours === 9 && minutes >= 0 && minutes < 30) {
      // Flash sale is active, count down to 09:30:00
      const totalSecondsLeft = (29 - minutes) * 60 + (59 - seconds);
      const m = Math.max(0, Math.floor(totalSecondsLeft / 60));
      const s = Math.max(0, totalSecondsLeft % 60);
      return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    } else {
      // Flash sale is inactive. Let's find time until 09:00:00.
      let targetDate = new Date(wibTime);
      targetDate.setHours(9, 0, 0, 0);
      if (wibTime.getHours() >= 9 && (wibTime.getHours() > 9 || wibTime.getMinutes() >= 30)) {
        // Next flash sale is tomorrow
        targetDate.setDate(targetDate.getDate() + 1);
      }
      const diffMs = targetDate.getTime() - wibTime.getTime();
      const diffSecs = Math.max(0, Math.floor(diffMs / 1000));
      const h = Math.floor(diffSecs / 3600);
      const m = Math.floor((diffSecs % 3600) / 60);
      const s = diffSecs % 60;
      return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }
  }, [wibTime]);

  // Dynamically priced pricelist data with flash sale support
  const currentPricelistData = useMemo(() => {
    return PRICELIST_DATA.map(item => {
      if (isFlashSaleActive) {
        if (item.id === 'joko_dds_550j') return { ...item, price: 25000, originalPrice: 30000, isPromo: true };
        if (item.id === 'joko_cdid_50m') return { ...item, price: 20000, originalPrice: 25000, isPromo: true };
      }
      return item;
    });
  }, [isFlashSaleActive]);

  // Utility to format currency in Rupiah
  const formatRupiah = (value: number) => {
    if (value === 0) return 'Gratis';
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  // Determine cart items categories
  const hasJoko = useMemo(() => {
    return cart.some(item => item.item.category === 'joko');
  }, [cart]);

  const hasRobuxInstant = useMemo(() => {
    return cart.some(item => item.item.category === 'robux_instant');
  }, [cart]);

  const requiresPassword = useMemo(() => {
    return hasJoko || hasRobuxInstant;
  }, [hasJoko, hasRobuxInstant]);

  const hasGamepassOrRobux = useMemo(() => {
    return cart.some(item => item.item.category !== 'joko');
  }, [cart]);





  // Handle Cart Operations
  const addToCart = (item: PricelistItem) => {
    if (item.isComingSoon) return;

    // Get the dynamically priced version of this item
    const resolvedItem = currentPricelistData.find(p => p.id === item.id) || item;

    if (resolvedItem.category === 'robux_instant') {
      setShowRobuxWarningModal(true);
    }

    setCart(prevCart => {
      const existingIndex = prevCart.findIndex(cartItem => cartItem.item.id === resolvedItem.id);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].item = { ...resolvedItem };
        updated[existingIndex].quantity += 1;
        setToastMessage(`Menambah jumlah: ${resolvedItem.name}`);
        return updated;
      }
      setToastMessage(`Ditambahkan ke keranjang: ${resolvedItem.name}`);
      return [...prevCart, { item: { ...resolvedItem }, quantity: 1 }];
    });
  };

  const updateQuantity = (itemId: string, amount: number) => {
    setCart(prevCart => {
      return prevCart
        .map(cartItem => {
          if (cartItem.item.id === itemId) {
            const newQty = cartItem.quantity + amount;
            return { ...cartItem, quantity: newQty };
          }
          return cartItem;
        })
        .filter(cartItem => cartItem.quantity > 0);
    });
  };

  const removeFromCart = (itemId: string, itemName: string) => {
    setCart(prevCart => prevCart.filter(cartItem => cartItem.item.id !== itemId));
    setToastMessage(`Dihapus dari keranjang: ${itemName}`);
  };

  const clearCart = () => {
    setCart([]);
    setToastMessage('Keranjang dikosongkan');
  };

  const cartCount = useMemo(() => {
    return cart.reduce((acc, curr) => acc + curr.quantity, 0);
  }, [cart]);

  const cartTotal = useMemo(() => {
    return cart.reduce((acc, curr) => acc + (curr.item.price * curr.quantity), 0);
  }, [cart]);

  // Search filter
  const filteredItems = useMemo(() => {
    return currentPricelistData.filter(item => {
      const matchesCategory = item.category === selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            (item.subCategory && item.subCategory.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [currentPricelistData, selectedCategory, searchQuery]);

  // Group items by subcategory (for beautiful layout segmentation)
  const groupedItems = useMemo(() => {
    const groups: Record<string, PricelistItem[]> = {};
    filteredItems.forEach(item => {
      const sub = item.subCategory || 'Layanan Utama';
      if (!groups[sub]) groups[sub] = [];
      groups[sub].push(item);
    });
    return groups;
  }, [filteredItems]);

  // Handle Form Input Change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  // Validate form before Discord redirection
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.usernameRoblox.trim()) {
      newErrors.usernameRoblox = 'Username Roblox wajib diisi!';
    }
    
    if (requiresPassword) {
      if (!formData.passwordRoblox || !formData.passwordRoblox.trim()) {
        newErrors.passwordRoblox = 'Password Roblox wajib diisi!';
      }
    }

    if (hasJoko) {
      if (!formData.uangSekarang || !formData.uangSekarang.trim()) {
        newErrors.uangSekarang = 'Info Uang Sekarang wajib diisi!';
      }
    }

    if (!formData.usernameDiscord || !formData.usernameDiscord.trim()) {
      newErrors.usernameDiscord = 'Username Discord wajib diisi!';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit Order and Redirect to Discord
  const handleCheckoutSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!validateForm()) return;

    if (hasJoko) {
      setShowJokiWarning(true);
    } else {
      setShowRefundModal(true);
    }
  };

  const handleJokiWarningNext = () => {
    setShowJokiWarning(false);
    setShowJokiRulesModal(true);
  };

  const handleJokiRulesNext = () => {
    setShowJokiRulesModal(false);
    setShowRefundModal(true);
  };

  const handleRefundNext = () => {
    setShowRefundModal(false);
    executeCheckoutRedirect();
  };

  const executeCheckoutRedirect = () => {
    setShowJokiWarning(false);
    setShowJokiRulesModal(false);
    setShowRefundModal(false);
    
    // Save user's newly placed order in localStorage so it appears in Live Transactions immediately
    try {
      const stored = localStorage.getItem('toko_entong_user_orders');
      let userOrdersList = [];
      if (stored) {
        userOrdersList = JSON.parse(stored);
      }
      
      const obfuscateRobloxName = (name: string): string => {
        if (!name) return 'An****us';
        const cleaned = name.trim();
        if (cleaned.length <= 4) {
          return cleaned[0] + '****' + cleaned[cleaned.length - 1];
        }
        const start = cleaned.substring(0, 2);
        const end = cleaned.substring(cleaned.length - 2);
        return `${start}****${end}`;
      };

      cart.forEach((cartItem) => {
        const item = cartItem.item;
        let catName = 'Layanan';
        if (item.category === 'joko') {
          catName = item.subCategory || 'Joki Roblox';
        } else if (item.category === 'gamepass_dds_kilat') {
          catName = 'GP DDS';
        } else if (item.category === 'gamepass_cdid') {
          catName = 'GP CDID';
        } else if (item.category === 'robux_instant') {
          catName = 'Robux Instant';
        }

        const newOrderObj = {
          id: `TX-${Math.floor(100000 + Math.random() * 900000)}`,
          buyerName: obfuscateRobloxName(formData.usernameRoblox),
          productName: `${item.name} ${cartItem.quantity > 1 ? `(x${cartItem.quantity})` : ''}`,
          price: formatRupiah(item.price * cartItem.quantity),
          category: item.category,
          categoryName: catName,
          status: 'Selesai',
          relativeTime: 'Baru saja',
          timestamp: new Date().toISOString(),
          initial: formData.usernameRoblox[0]?.toUpperCase() || 'U',
          avatarBg: 'bg-emerald-600'
        };
        userOrdersList.unshift(newOrderObj);
      });

      localStorage.setItem('toko_entong_user_orders', JSON.stringify(userOrdersList.slice(0, 30)));
      window.dispatchEvent(new CustomEvent('toko_entong_new_order'));
    } catch (e) {
      console.error('Error saving user order to history:', e);
    }
    
    // Generate Order Text
    let orderItemsText = '';
    cart.forEach((cartItem, index) => {
      orderItemsText += `${index + 1}. *${cartItem.item.name}* (x${cartItem.quantity}) - ${formatRupiah(cartItem.item.price * cartItem.quantity)}\n`;
    });

    let message = `Halo Admin Toko Entong, saya mau order:\n\n`;
    message += `${orderItemsText}\n`;
    message += `*Total Pembayaran:* ${formatRupiah(cartTotal)}\n\n`;

    if (hasJoko) {
      message += `Kode: *Joko Cash*\n\n`;
    }

    if (jokiItemsEstimations.length > 0) {
      message += `*Estimasi Waktu Joki:*\n`;
      jokiItemsEstimations.forEach(item => {
        message += `• ${item.name}: ${item.estimation}\n`;
      });
      message += `(Waktu pengerjaan manual bisa lebih cepat/lambat)\n\n`;
    }

    message += `*Data Akun:*\n`;
    message += `• Username Roblox: ${formData.usernameRoblox}\n`;

    if (requiresPassword) {
      message += `• Password Roblox: ${formData.passwordRoblox}\n`;
    }

    if (hasJoko) {
      message += `• Uang Sekarang di Game: ${formData.uangSekarang}\n`;
    }

    message += `• Username Discord: ${formData.usernameDiscord}\n`;

    message += `\nTerima kasih, mohon segera diproses ya Admin! 😊🙏`;

    // Save message for modal
    setGeneratedOrderText(message);
    setIsCopied(false);

    // Try to auto-copy
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(message);
        setToastMessage('📋 Format order disalin otomatis!');
        setIsCopied(true);
      }
    } catch (err) {
      console.error('Auto-copy failed:', err);
    }

    setShowDiscordModal(true);
  };

  const handleManualCopy = () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(generatedOrderText);
        setIsCopied(true);
        setToastMessage('📋 Format order berhasil disalin!');
        return;
      }
    } catch (err) {
      console.error('Clipboard API error:', err);
    }

    // Fallback for older/unsupported devices
    try {
      const textArea = document.createElement('textarea');
      textArea.value = generatedOrderText;
      textArea.style.top = '0';
      textArea.style.left = '0';
      textArea.style.position = 'fixed';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      const successful = document.execCommand('copy');
      document.body.removeChild(textArea);
      if (successful) {
        setIsCopied(true);
        setToastMessage('📋 Format order berhasil disalin!');
        return;
      }
    } catch (fallbackErr) {
      console.error('Fallback copy error:', fallbackErr);
    }

    setToastMessage('⚠️ Gagal menyalin otomatis. Silakan salin teks di bawah secara manual!');
  };

  // Active Category Config Object
  const activeCategoryConfig = useMemo(() => {
    return CATEGORIES_CONFIG.find(c => c.id === selectedCategory);
  }, [selectedCategory]);

  if (showLinktree) {
    return (
      <div className={`relative min-h-screen text-slate-100 font-sans overflow-x-hidden ${isLowEndMode ? 'low-end-mode' : ''}`}>
        {/* Animated gradient mesh background */}
        <div className={isLowEndMode ? "fixed inset-0 bg-[#070b13] -z-10" : "mesh-bg"} />

        {/* Hero Header Glow background glow effects */}
        {!isLowEndMode && (
          <>
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute top-[600px] right-1/4 w-[400px] h-[400px] bg-cyan-600/5 rounded-full blur-[100px] pointer-events-none" />
          </>
        )}

        <LinktreePortal 
          isLowEndMode={isLowEndMode}
          isShopOpen={isShopOpen}
          logoBoyPeci={logoBoyPeci}
          onEnterStore={() => {
            setShowLinktree(false);
            setToastMessage('🚀 Selamat datang di website Toko Entong Store! Silakan pilih layanan Anda.');
          }}
          onShowToast={(msg) => setToastMessage(msg)}
        />

        {/* TOAST NOTIFICATION CONTAINER */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 bg-slate-900/95 border border-blue-500/30 shadow-[0_4px_25px_rgba(59,130,246,0.3)] backdrop-blur-md text-white text-sm font-bold py-3.5 px-6 rounded-2xl flex items-center gap-2.5"
            >
              <CheckCircle className="w-4 h-4 text-sky-400 shrink-0" />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className={`relative min-h-screen text-slate-100 font-sans overflow-x-hidden ${isLowEndMode ? 'low-end-mode' : ''}`}>
      {/* Marquee text berjalan when shop is closed */}
      {!isShopOpen && (
        <div className="w-full bg-gradient-to-r from-red-600 via-rose-600 to-red-600 text-white py-2 px-4 text-xs sm:text-sm font-bold shadow-lg border-b border-red-500/30 relative z-50 overflow-hidden">
          <marquee scrollamount="6" className="font-sans">
            ⚠️ Toko Sedang Tutup • Toko Buka Lagi Jam 09.00 Wib &lt;3 • Kamu tetap bisa membuat pesanan dan akan otomatis diproses segera setelah toko buka kembali! ✨
          </marquee>
        </div>
      )}

      {/* Animated gradient mesh background */}
      <div className={isLowEndMode ? "fixed inset-0 bg-[#070b13] -z-10" : "mesh-bg"} />

      {/* Hero Header Glow background glow effects */}
      {!isLowEndMode && (
        <>
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute top-[600px] right-1/4 w-[400px] h-[400px] bg-cyan-600/5 rounded-full blur-[100px] pointer-events-none" />
        </>
      )}

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-24 relative z-10">
        
        {/* TOP BAR / NAVDiscordATION */}
        <header className="flex items-center justify-between p-3 sm:p-4 mb-6 sm:mb-8 border border-[#00d2ff]/10 glass-card rounded-2xl">
          <div className="flex items-center gap-2 sm:gap-3">
            <img src={logoBoyPeci} alt="Logo" className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl object-cover border border-[#00d2ff]/30 shadow-[0_0_15px_rgba(0,210,255,0.4)]" referrerPolicy="no-referrer" loading="lazy" decoding="async" />
            <div>
              <h1 className="text-base sm:text-2xl font-extrabold text-white tracking-tight flex items-center gap-1 sm:gap-1.5">
                Toko Entong <span className="text-[#00d2ff] neon-text-blue">Store</span>
              </h1>
              <p className="text-[10px] sm:text-xs text-[#00d2ff]/80 font-medium hidden sm:block tracking-wide">ROBLOX JOKI & GIFT GAMEPASS</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Low End Device Mode Toggle */}
            <button
              onClick={toggleLowEndMode}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all duration-300 border cursor-pointer ${
                isLowEndMode 
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-400 hover:bg-amber-500/20 shadow-[0_0_15px_rgba(245,158,11,0.15)]' 
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
              title={isLowEndMode ? 'Matikan Mode Hemat (Gunakan Animasi & Blur)' : 'Aktifkan Mode Hemat (Performa Cepat!)'}
            >
              <Zap className={`w-3.5 h-3.5 ${isLowEndMode ? 'text-amber-400 animate-pulse' : 'text-slate-500'}`} />
              <span className="hidden sm:inline">{isLowEndMode ? 'Mode Hemat (Aktif)' : 'Mode Hemat (HP/PC Kentang)'}</span>
              <span className="sm:hidden">{isLowEndMode ? 'Hemat' : 'Hemat'}</span>
            </button>

            <a 
              href="https://discord.gg/P4rWrF5rF" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 bg-gradient-to-r from-[#5865F2]/20 to-[#5865F2]/10 hover:from-[#5865F2]/30 hover:to-[#5865F2]/20 border border-[#5865F2]/30 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 text-slate-200 shadow-lg shadow-[#5865F2]/10"
            >
              <MessageSquare className="w-4 h-4 text-[#5865F2]" />
              <span>Join Discord</span>
            </a>
          </div>
        </header>
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10 items-stretch">
          
          {/* Welcome Card */}
          <div className="lg:col-span-7 rounded-3xl glass-card p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group border-[#00d2ff]/20 shadow-xl shadow-[#00d2ff]/5">
            {/* Ambient inner glow */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#00d2ff]/15 rounded-full blur-2xl pointer-events-none" />
            
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00d2ff]/10 border border-[#00d2ff]/20 text-xs font-semibold text-[#00d2ff] mb-6 uppercase tracking-wider">
                <Zap className="w-3.5 h-3.5 text-[#00d2ff] fill-[#00d2ff]/20 animate-pulse" />
                <span>Pricelist Resmi & Aman</span>
              </div>
              
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight mb-4">
                Selamat Datang Di <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d2ff] via-sky-400 to-indigo-400 neon-text-blue">
                  Toko Entong
                </span>
              </h2>
              
              <p className="text-lg sm:text-2xl font-bold text-[#00d2ff] neon-text-blue mb-6 flex items-center gap-2">
                🚀 Top Up Roblox Ga Pake Lama!
              </p>
              
              <p className="text-slate-400 text-sm max-w-xl leading-relaxed mb-6">
                Penyedia joki game simulator paling lancar, gift gamepass CDID dan DDS paling hemat, serta Robux 100% legal terpercaya. Proses kilat dan pengerjaan super rapi!
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-2 rounded-xl text-xs text-emerald-400 font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>100% Anti-Minus & Legal</span>
              </div>
              <div className="flex items-center gap-2 bg-[#00d2ff]/10 border border-[#00d2ff]/20 px-3 py-2 rounded-xl text-xs text-[#00d2ff] font-semibold">
                <Clock className="w-4 h-4" />
                <span>Proses Cepat & Rapih</span>
              </div>
              <button
                onClick={() => {
                  document.getElementById('pricelist-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex items-center gap-2 bg-gradient-to-r from-[#00d2ff] to-[#00f2fe] hover:from-[#00c2ff] hover:to-[#00e2fe] border border-[#00d2ff]/50 px-4 py-2 rounded-xl text-xs text-slate-900 font-extrabold shadow-[0_0_15px_rgba(0,210,255,0.4)] transition-all hover:scale-105 active:scale-95 cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Lihat Pricelist</span>
              </button>
            </div>
          </div>

          {/* Operational Hours / Live Status */}
          <div className="lg:col-span-5 rounded-3xl glass-card p-6 sm:p-7 border-[#00d2ff]/10 flex flex-col justify-between">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                <h3 className="text-sm font-extrabold text-slate-100 flex items-center gap-2 tracking-wider uppercase">
                  <Clock className="w-4 h-4 text-[#00d2ff]" />
                  Waktu & Operasional Toko
                </h3>
                <span className="self-start sm:self-auto text-xs font-bold text-cyan-400 bg-cyan-500/5 border border-cyan-500/15 px-2.5 py-1 rounded-xl font-mono flex items-center gap-1.5 shadow-[0_0_15px_rgba(6,182,212,0.05)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {wibTime.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }).replace(/\./g, ':')} WIB
                </span>
              </div>
              
              <div className="space-y-2.5">
                {[
                  { label: "Jam Operasional Toko", time: "09.00 - 23.00 WIB", isOpen: isShopOpen },
                  { label: "Gamepass DDS", time: "10.00 - 22.00 WIB", isOpen: isDDSOpen },
                  { label: "Robux Instant (Via Login)", time: "12.00 - 20.00 WIB", isOpen: isRobuxInstantOpen }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-950/30 border border-slate-900/40 hover:border-slate-800/30 transition-all duration-300">
                    <span className="text-xs font-semibold text-slate-300">{item.label}</span>
                    <div className="flex items-center gap-2.5">
                      <span className={`text-[10px] font-black tracking-wider uppercase ${item.isOpen ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {item.isOpen ? 'Buka' : 'Tutup'}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-slate-800" />
                      <span className="text-xs font-semibold text-slate-400 font-mono">{item.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
 
            <div className="mt-5 p-3.5 rounded-xl bg-slate-950/20 border border-slate-900/60 text-[11px] text-slate-400 leading-relaxed flex gap-2.5 items-start">
              <Info className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
              <p>
                Semua transaksi diproses aman & cepat. Layanan Joki diproses secara manual sesuai antrean, mohon bersabar demi kenyamanan & keamanan akun Anda.
              </p>
            </div>
          </div>

        </section>

        {/* TRUST & STATS BANNER */}
        <section className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Stat 1 */}
            <div className="relative overflow-hidden rounded-2xl border border-[#00d2ff]/15 bg-gradient-to-br from-[#091530] to-[#04091a] p-5 shadow-lg shadow-[#00d2ff]/2 flex items-center gap-4 group hover:border-[#00d2ff]/30 transition-all duration-300">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#00d2ff]/5 rounded-full blur-xl group-hover:bg-[#00d2ff]/10 transition-all duration-300" />
              <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#00d2ff]/20 to-[#00d2ff]/5 border border-[#00d2ff]/30 flex items-center justify-center shadow-[0_0_15px_rgba(0,210,255,0.15)] shrink-0">
                <User className="w-6 h-6 text-[#00d2ff]" />
              </div>
              <div>
                <h4 className="text-xl sm:text-2xl font-black text-white tracking-tight">5.241+</h4>
                <p className="text-xs sm:text-sm text-slate-300 font-medium">Customer Sudah Beli</p>
              </div>
            </div>

            {/* Stat 3 */}
            <div className="relative overflow-hidden rounded-2xl border border-amber-500/15 bg-gradient-to-br from-[#1c1210] to-[#04091a] p-5 shadow-lg shadow-amber-500/2 flex items-center gap-4 group hover:border-amber-500/30 transition-all duration-300">
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-xl group-hover:bg-amber-500/10 transition-all duration-300" />
              <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-500/20 to-amber-500/5 border border-amber-500/30 flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.15)] shrink-0">
                <Zap className="w-6 h-6 text-amber-400 animate-pulse" />
              </div>
              <div>
                <h4 className="text-xl sm:text-2xl font-black text-white tracking-tight">Rata-Rata Kirim</h4>
                <p className="text-xs sm:text-sm text-slate-300 font-medium">Kurang Dari 1 Jam ⚡</p>
              </div>
            </div>

          </div>
        </section>

        {/* LAYANAN PREMIUM & KONTAK CEPAT BANNER */}
        <section className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {/* Card 1: Beli Akun Roblox Ganteng */}
            <div 
              onClick={() => window.open('https://discord.gg/P4rWrF5rF', '_blank')}
              className="relative overflow-hidden rounded-3xl border border-amber-500/20 bg-gradient-to-br from-[#120a06] via-[#1a0f08] to-[#04091a] p-5 sm:p-6 shadow-xl hover:border-amber-500/40 transition-all duration-300 group cursor-pointer flex flex-col justify-between min-h-[170px] sm:min-h-[190px]"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl group-hover:bg-amber-500/10 transition-all duration-300 pointer-events-none" />
              
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] font-black text-amber-400 bg-amber-500/10 border border-amber-500/30 px-2.5 py-1 rounded-md uppercase tracking-wider">
                    🔥 BEST OUTFIT DEAL
                  </span>
                  <ExternalLink className="w-4 h-4 text-amber-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
                
                <h3 className="text-lg sm:text-xl font-black text-white leading-tight tracking-tight mb-2 flex items-center gap-1.5">
                  Beli Akun Roblox Ganteng 🎭✨
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed max-w-md">
                  Cari akun Roblox Sultan, Outfit Ganteng, dan Siap Main? Langsung klik untuk order & dapatkan katalog akun terlengkap di Discord kami!
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-900/40 pt-3">
                <span className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">
                  Garansi Aman & Murah
                </span>
                <span className="text-xs font-extrabold text-amber-400 flex items-center gap-1 group-hover:underline">
                  Join Discord Toko Entong ↗️
                </span>
              </div>
            </div>

            {/* Card 2: Panduan Buat Discord */}
            <div 
              onClick={() => setShowTutorialModal(true)}
              className="relative overflow-hidden rounded-3xl border border-pink-500/20 bg-gradient-to-br from-[#1c0813] via-[#100713] to-[#04091a] p-5 sm:p-6 shadow-xl hover:border-pink-500/40 transition-all duration-300 group cursor-pointer flex flex-col justify-between min-h-[170px] sm:min-h-[190px]"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/5 rounded-full blur-2xl group-hover:bg-pink-500/10 transition-all duration-300 pointer-events-none" />
              
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] font-black text-pink-400 bg-pink-500/10 border border-pink-500/30 px-2.5 py-1 rounded-md uppercase tracking-wider">
                    📖 PANDUAN PEMULA & ANAK-ANAK
                  </span>
                  <HelpCircle className="w-4 h-4 text-pink-400 group-hover:rotate-12 transition-transform" />
                </div>
                
                <h3 className="text-lg sm:text-xl font-black text-white leading-tight tracking-tight mb-2 flex items-center gap-1.5">
                  Belum Punya Akun Discord? 🎮✨
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed max-w-md">
                  Jangan khawatir! Klik di sini untuk panduan <span className="font-extrabold text-white">Download & Buat Akun Discord</span> paling gampang, jelas, dan cepat (hanya 1 menit selesai).
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-900/40 pt-3">
                <span className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">
                  Sangat Mudah & Praktis
                </span>
                <span className="text-xs font-extrabold text-pink-400 flex items-center gap-1 group-hover:underline">
                  Buka Panduan Discord ↗️
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* FLASH SALE HARIAN SECTION */}
        {isFlashSaleVisible && (
          <section className="mb-8 relative overflow-hidden rounded-3xl border border-amber-500/30 bg-gradient-to-br from-[#120a06] via-[#1a0f08] to-[#04091a] p-6 sm:p-8 shadow-[0_0_30px_rgba(245,158,11,0.15)]">
            {/* Glowing ambient dots background */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-rose-500/5 rounded-full blur-3xl -z-10" />

            {/* Flash Sale Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-amber-500/20 pb-5 mb-6">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-rose-500 border border-amber-400/40 flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.3)] shrink-0 animate-pulse">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black text-amber-400 bg-amber-500/10 border border-amber-500/30 px-2.5 py-0.5 rounded-md uppercase tracking-widest">FLASH SALE</span>
                    {isFlashSaleActive ? (
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    ) : null}
                  </div>
                  <h3 className="text-xl font-black text-white tracking-tight mt-1">
                    ⚡ FLASH SALE HARIAN TOKO ENTONG
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5 font-medium">
                    Promo super murah hadir setiap hari mulai pukul <span className="text-amber-400 font-bold">09.00 - 09.30 WIB</span>!
                  </p>
                </div>
              </div>

              {/* Live Countdown Clock */}
              <div className={`p-4 rounded-2xl border flex flex-col items-center md:items-end justify-center min-w-[180px] transition-all duration-300 ${
                isFlashSaleActive 
                  ? 'bg-red-500/10 border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.1)]' 
                  : 'bg-slate-950/40 border-slate-800/80'
              }`}>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  {isFlashSaleActive ? '🔥 Sedang Berlangsung!' : '⏳ Menuju Flash Sale:'}
                </span>
                <div className="flex items-center gap-2 mt-1">
                  <Clock className={`w-4 h-4 ${isFlashSaleActive ? 'text-red-400 animate-spin' : 'text-slate-400'}`} style={{ animationDuration: isFlashSaleActive ? '8s' : '0s' }} />
                  <span className={`font-mono text-xl font-black tracking-wider ${isFlashSaleActive ? 'text-red-400 drop-shadow-[0_0_10px_rgba(239,68,68,0.3)]' : 'text-amber-400'}`}>
                    {flashSaleCountdown}
                  </span>
                </div>
              </div>
            </div>

            {/* Flash Sale Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 max-w-2xl mx-auto gap-5">
              {[
                { id: 'joko_dds_550j', name: 'Joko DDS 550 Juta', promoPrice: 25000, origPrice: 30000, category: 'joko', badge: '💵 Cash DDS', description: 'Joki DDS 550 Juta Cash' },
                { id: 'joko_cdid_50m', name: 'Joko CDID 50 Miliar', promoPrice: 20000, origPrice: 25000, category: 'joko', badge: '🏎️ Cash CDID', description: 'Joki CDID 50 Miliar Cash' }
              ].map((promoItem) => {
                // Find if this promo item is already in the cart
                const inCartItem = cart.find(c => c.item.id === promoItem.id);
                
                // Get the actual PricelistItem template for adding to cart
                const originalItem = PRICELIST_DATA.find(p => p.id === promoItem.id);

                const handleAddPromoToCart = () => {
                  if (originalItem) {
                    if (!isFlashSaleActive) {
                      setToastMessage(`ℹ️ Flash sale belum aktif. Menambahkan harga normal ke keranjang.`);
                      window.open("https://discord.gg/P4rWrF5rF", "_blank");
                    } else {
                      window.open("https://discord.gg/P4rWrF5rF", "_blank");
                    }
                  }
                };

                return (
                  <div 
                    key={promoItem.id}
                    className={`rounded-2xl border p-4.5 transition-all duration-300 relative flex flex-col justify-between group overflow-hidden ${
                      isFlashSaleActive
                        ? inCartItem 
                          ? 'bg-amber-950/20 border-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.15)]'
                          : 'bg-[#090b14]/90 border-amber-500/20 hover:border-amber-500/50 hover:shadow-[0_0_15px_rgba(245,158,11,0.1)]'
                        : 'bg-slate-950/60 border-slate-900/80 opacity-75 hover:opacity-90'
                    }`}
                  >
                    {/* Promo ribbon badge */}
                    {isFlashSaleActive && (
                      <div className="absolute top-0 right-0 bg-gradient-to-l from-red-600 to-rose-500 text-white font-extrabold text-[8px] tracking-widest px-3 py-1 rounded-bl-xl uppercase shadow-md">
                        SAVE {Math.round((1 - promoItem.promoPrice / promoItem.origPrice) * 100)}%
                      </div>
                    )}

                    <div>
                      {/* Badge */}
                      <span className={`text-[9px] px-2 py-0.5 rounded-md font-bold uppercase tracking-wider inline-block mb-2 ${
                        promoItem.id.includes('cdid') 
                          ? 'bg-blue-500/10 text-blue-300 border border-blue-500/20' 
                          : 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
                      }`}>
                        {promoItem.badge}
                      </span>

                      <h4 className="font-extrabold text-white text-sm leading-snug group-hover:text-amber-400 transition-colors">
                        {promoItem.description}
                      </h4>
                      <p className="text-[10px] text-slate-500 mt-0.5 font-medium">
                        Proses Joki Cepat & Garansi Aman 100%
                      </p>
                    </div>

                    {/* Pricing and Button */}
                    <div className="mt-5 pt-3.5 border-t border-slate-900/80 flex items-center justify-between gap-2">
                      <div className="flex flex-col text-left">
                        <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Promo Price</span>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="text-slate-500 text-xs line-through font-mono">
                            {formatRupiah(promoItem.origPrice)}
                          </span>
                          <span className={`font-mono text-sm font-extrabold ${isFlashSaleActive ? 'text-emerald-400' : 'text-slate-400'}`}>
                            {formatRupiah(isFlashSaleActive ? promoItem.promoPrice : promoItem.origPrice)}
                          </span>
                        </div>
                      </div>

                      {/* Quantity Selector or CTA Button */}
                      {inCartItem ? (
                        <div className="flex items-center bg-slate-900 border border-amber-500/30 rounded-xl p-0.5 shadow-inner">
                          <button
                            onClick={() => updateQuantity(promoItem.id, -1)}
                            className="w-7 h-7 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-base cursor-pointer transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2 font-mono font-bold text-xs text-amber-400 min-w-[15px] text-center">
                            {inCartItem.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(promoItem.id, 1)}
                            className="w-7 h-7 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-base cursor-pointer transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={handleAddPromoToCart}
                          disabled={originalItem?.isComingSoon}
                          className={`px-3.5 py-2 rounded-xl font-extrabold text-[10px] tracking-wider uppercase transition-all shadow-md cursor-pointer flex items-center gap-1 shrink-0 ${
                            isFlashSaleActive 
                              ? 'bg-gradient-to-r from-amber-500 to-rose-500 text-[#050505] hover:from-amber-400 hover:to-rose-400 shadow-amber-500/25 active:scale-95' 
                              : 'bg-slate-800 text-slate-400 border border-slate-700 hover:bg-slate-700 hover:text-white'
                          }`}
                        >
                          <Plus className="w-3 h-3" />
                          <span>{isFlashSaleActive ? 'Order Promo Discord' : 'Order via Discord'}</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* TESTIMONIAL & REAL-TIME ACTIVITY SECTION */}
        <section className="mb-12">
          <LiveActivity isLowEndMode={isLowEndMode} onShowToast={(msg) => setToastMessage(msg)} />
        </section>

        {/* SEARCH BAR & GENERAL INSTRUCTIONS */}
        <section className="mb-8" id="pricelist-section">
          <div className="relative glass-card rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between border-blue-500/10">
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-400/20">
                <Search className="w-5 h-5 text-blue-400" />
              </div>
              <div className="text-left">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Cari Item Pricelist</h4>
                <p className="text-xs text-slate-400">Temukan joki, gamepass, atau robux impianmu dengan cepat</p>
              </div>
            </div>
            
            <div className="relative w-full md:max-w-md">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ketik nama item/nominal cash (contoh: 1 Miliar, Custom)..."
                className="w-full bg-[#050b18]/80 text-sm text-slate-200 placeholder-slate-500 border border-blue-500/20 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 rounded-xl py-3 pl-4 pr-10 outline-none transition-all duration-300"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* CATEGORY NAV / FILTER */}
        <section className="mb-8">
          <h3 className="text-base font-bold text-sky-400 uppercase tracking-widest mb-4 flex items-center gap-2">
            <span>●</span> PILIH KATEGORI LAYANAN
          </h3>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {CATEGORIES_CONFIG.map((category) => {
              const isActive = selectedCategory === category.id;
              
              // Map icons dynamically
              const getIcon = (iconName: string) => {
                switch (iconName) {
                  case 'Zap': return <Zap className={`w-5 h-5 ${isActive ? 'text-black' : 'text-[#00d2ff]'}`} />;
                  case 'Clock': return <Clock className={`w-5 h-5 ${isActive ? 'text-black' : 'text-[#00d2ff]'}`} />;
                  case 'Gift': return <Gift className={`w-5 h-5 ${isActive ? 'text-black' : 'text-[#00d2ff]'}`} />;
                  case 'Coins': return <Coins className={`w-5 h-5 ${isActive ? 'text-black' : 'text-[#00d2ff]'}`} />;
                  case 'Calendar': return <Calendar className={`w-5 h-5 ${isActive ? 'text-black' : 'text-[#00d2ff]'}`} />;
                  case 'GraduationCap': return <GraduationCap className={`w-5 h-5 ${isActive ? 'text-black' : 'text-[#00d2ff]'}`} />;
                  default: return <Home className="w-5 h-5 text-[#00d2ff]" />;
                }
              };

              return (
                <button
                  key={category.id}
                  onClick={() => {
                    setSelectedCategory(category.id as ServiceCategory);
                    setSearchQuery(''); // clear search when category shifts
                    if (category.id === 'robux_instant') {
                      setShowRobuxWarningModal(true);
                    }
                  }}
                  className={`relative p-3 sm:p-4 rounded-2xl text-left transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer group h-28 sm:h-32 ${
                    isActive 
                      ? 'bg-gradient-to-tr from-[#00d2ff] to-blue-500 border-[#00d2ff] shadow-[0_0_20px_rgba(0,210,255,0.4)] scale-[1.02] text-black font-extrabold' 
                      : 'glass-card hover:border-[#00d2ff]/40 hover:bg-[#050505]/40 text-slate-300'
                   }`}
                >
                  {/* Glowing ambient decoration inside active */}
                  {isActive && (
                    <div className="absolute -right-5 -bottom-5 w-16 h-16 bg-white/20 rounded-full blur-xl" />
                  )}

                  <div className="flex items-center justify-between w-full">
                    <div className={`p-2.5 rounded-xl ${isActive ? 'bg-black/10' : 'bg-[#00d2ff]/10'}`}>
                      {getIcon(category.icon)}
                    </div>
                    <span className={`text-[10px] px-2 py-0.5 font-bold rounded-md ${
                      isActive 
                        ? 'bg-black/10 text-black' 
                        : 'bg-[#00d2ff]/10 text-[#00d2ff]'
                    }`}>
                      {category.badge}
                    </span>
                  </div>

                  <div className="mt-4">
                    <p className={`text-xs font-semibold ${isActive ? 'text-black/70' : 'text-slate-400'} flex items-center gap-1.5`}>
                      <span>ROBLOX</span>
                      {category.id === 'robux_instant' && (
                        <span className={`text-[9px] px-1.5 py-0.5 rounded-md font-extrabold ${isActive ? 'bg-black/20 text-black' : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/20'}`}>
                          VIA LOGIN
                        </span>
                      )}
                    </p>
                    <h4 className={`text-sm font-bold tracking-tight line-clamp-1 ${isActive ? 'text-black' : 'text-white'}`}>{category.name}</h4>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* WARNINGS & DISCLAIMERS FOR ACTIVE CATEGORY */}
        <AnimatePresence mode="wait">
          {activeCategoryConfig && (
            <motion.section
              key={selectedCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-8"
            >
              {/* Joko Category Specific Disclaimer */}
              {selectedCategory === 'joko' && (
                <div className="p-4 sm:p-5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-sm leading-relaxed flex gap-3 shadow-lg">
                  <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5 animate-pulse" />
                  <div>
                    <span className="font-extrabold text-amber-400 uppercase tracking-wider block mb-1">Pemberitahuan Penting:</span>
                    <p className="font-medium">
                      ⚠️ Info: Layanan Joko memerlukan login ke akun kamu dan butuh waktu proses pengerjaan (tidak instan langsung masuk).
                    </p>
                  </div>
                </div>
              )}

              {/* General description for others */}
              {selectedCategory !== 'joko' && (
                <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-400/20 text-blue-200 text-sm flex gap-3 items-center">
                  <Info className="w-5 h-5 text-blue-400 shrink-0" />
                  <p>{activeCategoryConfig.description}</p>
                </div>
              )}
            </motion.section>
          )}
        </AnimatePresence>



        {/* PRICELIST GRID SECTION */}
        <section className="mb-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <h3 className="text-xl font-bold text-white tracking-wide uppercase flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
              DAFTAR HARGA {activeCategoryConfig?.name}
            </h3>
            
            {searchQuery && (
              <span className="text-xs bg-blue-500/20 border border-blue-400/20 px-3 py-1 rounded-full text-blue-300">
                Ditemukan {filteredItems.length} hasil untuk "{searchQuery}"
              </span>
            )}
          </div>

          {filteredItems.length === 0 ? (
            <div className="rounded-3xl glass-card py-16 px-4 text-center border-blue-500/10">
              <AlertTriangle className="w-12 h-12 text-blue-400/60 mx-auto mb-4" />
              <h4 className="text-lg font-bold text-slate-200 mb-1">Item Tidak Ditemukan</h4>
              <p className="text-sm text-slate-400 max-w-md mx-auto">
                Coba gunakan kata kunci pencarian lain atau pilih kategori layanan di atas.
              </p>
            </div>
          ) : (
            // Group and map item categories beautifully
            <div className="space-y-10">
              {Object.keys(groupedItems).map((subCatName) => {
                const itemsInSub = groupedItems[subCatName];
                
                return (
                  <div key={subCatName} className="space-y-4">
                    {/* Subcategory title banner */}
                    <div className="flex items-center gap-2.5 pb-2 border-b border-blue-500/15">
                      <ChevronRight className="w-5 h-5 text-blue-400" />
                      <h4 className="text-base font-extrabold text-blue-100 tracking-wide uppercase">
                        {subCatName}
                      </h4>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                      {itemsInSub.map((item) => {
                        const inCartItem = cart.find(c => c.item.id === item.id);
                        
                        // Coming soon render
                        if (item.isComingSoon) {
                          return (
                            <div 
                              key={item.id}
                              className="relative rounded-2xl glass-card border-slate-800/40 p-5 opacity-65 flex flex-col justify-between overflow-hidden"
                            >
                              <div className="absolute right-3 top-3 bg-slate-900 border border-slate-700/60 text-[10px] px-2 py-0.5 rounded-md font-extrabold uppercase text-slate-400 tracking-wider">
                                Segera Hadir
                              </div>
                              <div>
                                <h5 className="font-bold text-slate-300 text-base mb-1">{item.name}</h5>
                                <p className="text-xs text-slate-500">Kategori: {activeCategoryConfig?.name}</p>
                              </div>
                              <div className="mt-6 flex items-center justify-between">
                                <span className="font-mono text-xs font-semibold text-slate-500">BELUM TERSEDIA</span>
                                <button
                                  disabled
                                  className="px-4 py-2 bg-slate-800 text-slate-500 border border-slate-700 rounded-xl text-xs font-extrabold uppercase"
                                >
                                  🔒 Soon
                                </button>
                              </div>
                            </div>
                          );
                        }

                        return (
                          <div 
                            key={item.id}
                            className={`rounded-2xl glass-card p-5 flex flex-col justify-between glass-card-hover relative overflow-hidden group transition-all duration-300 ${
                              inCartItem 
                                ? 'border-blue-500/50 shadow-[0_0_20px_rgba(59,130,246,0.15)] bg-slate-950/60' 
                                : ''
                            }`}
                          >
                            {/* Accent line top */}
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500/0 via-blue-500/20 to-blue-500/0 group-hover:via-blue-400/50 transition-all duration-300" />
                            
                            {/* Badges or tags inside */}
                            {inCartItem ? (
                              <div className="absolute top-3 right-3 bg-blue-500 text-white font-extrabold text-[10px] px-2.5 py-1 rounded-full uppercase flex items-center gap-1 shadow-md shadow-blue-500/20">
                                <Check className="w-3 h-3" />
                                <span>{inCartItem.quantity} Pesanan</span>
                              </div>
                            ) : null}

                            <div>
                              <span className="text-[10px] px-2 py-0.5 rounded-md font-bold uppercase tracking-wider inline-block mb-2 bg-blue-500/10 text-blue-300">
                                {item.itemType === 'cash' ? '💵 Cash Sim' : item.itemType === 'gp' ? '🎟️ Gamepass' : item.itemType === 'robux' ? '🪙 Robux' : '🛒 Layanan'}
                              </span>
                              
                              <h5 className="font-extrabold text-white text-base leading-snug group-hover:text-blue-300 transition-colors mb-1">
                                {item.name}
                              </h5>
                              <p className="text-[11px] text-slate-400 font-medium">
                                Toko Entong Official • Aman & Legal
                              </p>
                            </div>

                            <div className="mt-6 flex items-center justify-between pt-4 border-t border-blue-500/10">
                              <div className="flex flex-col">
                                <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Harga</span>
                                <span className="text-lg font-mono font-extrabold text-sky-400">
                                  {formatRupiah(item.price)}
                                </span>
                              </div>

                              {/* Tactile Big Kid-Friendly Button */}
                              {inCartItem ? (
                                <div className="flex items-center bg-slate-900 border border-[#00d2ff]/30 rounded-xl p-1 shadow-inner">
                                  <button
                                    onClick={() => updateQuantity(item.id, -1)}
                                    className="w-8 h-8 rounded-lg bg-[#00d2ff]/10 hover:bg-[#00d2ff]/20 text-[#00d2ff] flex items-center justify-center font-bold text-lg cursor-pointer transition-colors"
                                  >
                                    <Minus className="w-4 h-4" />
                                  </button>
                                  <span className="px-3 font-mono font-bold text-sm text-[#00d2ff] min-w-[20px] text-center">
                                    {inCartItem.quantity}
                                  </span>
                                  <button
                                    onClick={() => updateQuantity(item.id, 1)}
                                    className="w-8 h-8 rounded-lg bg-[#00d2ff]/10 hover:bg-[#00d2ff]/20 text-[#00d2ff] flex items-center justify-center font-bold text-lg cursor-pointer transition-colors"
                                  >
                                    <Plus className="w-4 h-4" />
                                  </button>
                                </div>
                              ) : (
                                <button
                                  onClick={() => window.open("https://discord.gg/P4rWrF5rF", "_blank")}
                                  className="px-4 py-2.5 rounded-xl font-extrabold text-xs tracking-wide uppercase active:scale-95 transition-all shadow-md cursor-pointer flex items-center gap-1.5 bg-[#00d2ff] text-[#050505] hover:bg-[#33e0ff] shadow-[#00d2ff]/20"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                  <span>Order via Discord</span>
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* TIME SCHEDULE & POLICY SUMMARY */}
        <section className="mt-12 glass-card rounded-3xl p-6 sm:p-8 border-blue-500/10 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-lg font-extrabold text-white mb-4 flex items-center gap-2 uppercase tracking-wider">
              <Clock className="w-5 h-5 text-blue-400" />
              Jam Operasional & Proses Toko
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              Toko Entong aktif memproses pesanan setiap hari sesuai dengan jadwal proses masing-masing kategori di bawah ini.
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-medium">
              <div className="bg-slate-950/50 p-3 rounded-xl border border-slate-900">
                <p className="text-slate-400 uppercase font-bold text-[10px] tracking-wide">JAM OPERASIONAL TOKO</p>
                <p className="text-white mt-1">Setiap Hari (09:00 - 23:00 WIB)</p>
              </div>
              <div className="bg-slate-950/50 p-3 rounded-xl border border-slate-900">
                <p className="text-slate-400 uppercase font-bold text-[10px] tracking-wide">PROSES GAMEPASS DDS</p>
                <p className="text-white mt-1">Setiap Hari (10:00 - 22:00 WIB)</p>
              </div>
              <div className="bg-slate-950/50 p-3 rounded-xl border border-slate-900">
                <p className="text-slate-400 uppercase font-bold text-[10px] tracking-wide">PROSES ROBUX INSTANT</p>
                <p className="text-white mt-1">Setiap Hari (12:00 - 20:00 WIB)</p>
              </div>
              <div className="bg-slate-950/50 p-3 rounded-xl border border-slate-900">
                <p className="text-slate-400 uppercase font-bold text-[10px] tracking-wide">PENGIRIMAN JOKI</p>
                <p className="text-white mt-1">Sesuai Antrean / Sabar</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <h4 className="text-lg font-extrabold text-white mb-4 flex items-center gap-2 uppercase tracking-wider">
                <Info className="w-5 h-5 text-blue-400" />
                Kebijakan Transaksi
              </h4>
              <ul className="space-y-3.5 text-sm text-slate-300 leading-relaxed font-medium">
                <li className="flex items-start gap-2.5">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold mt-0.5">1</span>
                  <span>Transaksi resmi hanya diproses melalui admin Discord resmi kami <span className="font-extrabold text-pink-400">@sientong.id</span>.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold mt-0.5">2</span>
                  <span>Pastikan memasukkan <span className="font-extrabold text-blue-300">Username Roblox</span> secara lengkap & akurat untuk menghindari salah kirim.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold mt-0.5">3</span>
                  <span>Setelah mengklik Pesan, format order otomatis akan disalin. Silakan tempelkan (paste) format tersebut langsung ke DM Discord kami.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-16 text-center border-t border-[#00d2ff]/10 pt-8 pb-4 text-slate-500 text-xs font-medium">
          {/* Social Media Section */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
            <a
              href="https://discord.gg/P4rWrF5rF"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#00d2ff]/5 border border-[#00d2ff]/20 hover:border-[#00d2ff]/60 hover:bg-[#00d2ff]/10 px-4 py-2 rounded-2xl transition-all duration-300 text-slate-300 hover:text-[#00d2ff]"
            >
              <MessageSquare className="w-4 h-4 text-[#00d2ff]" />
              <span>Discord Toko Entong</span>
            </a>
            <a
              href="https://www.tiktok.com/@sientong.id"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#00d2ff]/5 border border-[#00d2ff]/20 hover:border-[#00d2ff]/60 hover:bg-[#00d2ff]/10 px-4 py-2 rounded-2xl transition-all duration-300 text-slate-300 hover:text-[#00d2ff]"
            >
              <Share2 className="w-4 h-4 text-[#00d2ff]" />
              <span>TikTok @sientong.id</span>
            </a>

          </div>

          <p>© 2026 TOKO ENTONG — AMAN, CEPAT DAN TERPERCAYA. POWERED BY SIENTONG.ID</p>
          <p className="mt-1 text-[10px] text-slate-500 font-mono">Pricelist Updated: 09 Juli 2025 (v1.2.4) • Sesuai Update Terbaru</p>
          <p className="mt-2 text-[10px] text-slate-600">Created with Love. Perfect for mobile and PC view.</p>
        </footer>

      </div>

      {/* FLOATING ACTION BUTTONS */}
      {/* 1. Floating Help & Guide Buttons */}
      <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 flex flex-col gap-2 sm:gap-2.5 items-start">
        {/* Discord */}
        <a
          href="https://discord.gg/m/sientong.id"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500 text-white font-extrabold text-[11px] sm:text-sm px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-full shadow-[0_4px_15px_rgba(236,72,153,0.3)] hover:shadow-[0_4px_20px_rgba(236,72,153,0.5)] active:scale-95 transition-all duration-300 group"
          title="Butuh Bantuan? Hubungi Discord Toko Entong (Paling Fast Respon!)"
        >
          <div className="relative w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center bg-white/20 rounded-full">
            <MessageSquare className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white group-hover:scale-110 transition-transform" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-ping" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
          </div>
          <span className="tracking-wide hidden sm:inline">Discord (Fast Respon Utama ⚡)</span>
          <span className="tracking-wide sm:hidden">Discord ⚡</span>
        </a>

        {/* Panduan Buat Akun Discord */}
        <button
          onClick={() => setShowTutorialModal(true)}
          className="flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r from-slate-800 to-slate-900 hover:from-slate-750 hover:to-slate-850 border border-slate-700/50 text-slate-300 font-extrabold text-[10px] sm:text-xs px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-full shadow-[0_4px_10px_rgba(0,0,0,0.4)] active:scale-95 transition-all duration-300 group cursor-pointer"
          title="Panduan Download & Daftar Akun Discord"
        >
          <HelpCircle className="w-3.5 h-3.5 text-pink-400 group-hover:rotate-12 transition-transform" />
          <span className="tracking-wide">Panduan Daftar Discord 📖</span>
        </button>

        {/* Back to Linktree button */}
        <button
          onClick={() => {
            setShowLinktree(true);
            setToastMessage('🏠 Kembali ke menu pilihan utama.');
          }}
          className="flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r from-slate-900 to-slate-950 hover:from-slate-800 hover:to-slate-900 border border-slate-800 text-slate-400 hover:text-white font-extrabold text-[10px] sm:text-xs px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-full shadow-[0_4px_10px_rgba(0,0,0,0.4)] active:scale-95 transition-all duration-300 group cursor-pointer"
          title="Kembali ke Menu Pilihan (Linktree)"
        >
          <Home className="w-3.5 h-3.5 text-cyan-400 group-hover:scale-110 transition-transform" />
          <span className="tracking-wide">Menu Utama 🏠</span>
        </button>
      </div>

      {/* TOAST NOTIFICATION CONTAINER */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 bg-slate-900/95 border border-blue-500/30 shadow-[0_4px_25px_rgba(59,130,246,0.3)] backdrop-blur-md text-white text-sm font-bold py-3.5 px-6 rounded-2xl flex items-center gap-2.5"
          >
            <CheckCircle className="w-4 h-4 text-sky-400 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* DRAWER MODAL (CART & CHECKOUT FORM) */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Dark blur backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-[#02040a] z-50 backdrop-blur-xs"
            />

            {/* Sidebar drawer panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-lg bg-[#080d1a] border-l border-blue-500/15 z-50 shadow-2xl flex flex-col justify-between"
            >
              {/* Header */}
              <div className="p-5 border-b border-blue-500/10 flex items-center justify-between bg-[#040811]">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-blue-500/10 rounded-xl text-blue-400">
                    <ShoppingCart className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-white text-lg tracking-wide uppercase">
                      {checkoutStep === 'cart' ? 'Keranjang Pesanan' : 'Formulir Pembelian'}
                    </h3>
                    <p className="text-xs text-slate-400 font-medium">Toko Entong Game Store</p>
                  </div>
                </div>

                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 hover:bg-slate-800 rounded-xl transition-colors text-slate-400 hover:text-slate-200 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable content area */}
              <div className="flex-1 overflow-y-auto p-5 space-y-6">
                
                {/* STEP 1: CART LIST VIEW */}
                {checkoutStep === 'cart' && (
                  <>
                    {cart.length === 0 ? (
                      <div className="py-20 text-center">
                        <div className="w-16 h-16 rounded-full bg-blue-500/10 border border-blue-500/15 flex items-center justify-center mx-auto mb-4">
                          <ShoppingCart className="w-8 h-8 text-blue-400" />
                        </div>
                        <h4 className="text-base font-bold text-slate-300">Keranjang Masih Kosong</h4>
                        <p className="text-xs text-slate-500 max-w-xs mx-auto mt-1 leading-relaxed">
                          Silakan kembali ke daftar harga, pilih kategori, lalu tambahkan item top up favoritmu!
                        </p>
                        <button
                          onClick={() => setIsCartOpen(false)}
                          className="mt-6 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs uppercase tracking-wider transition-all"
                        >
                          Cari Pricelist
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Daftar Item ({cartCount})</span>
                          <button
                            onClick={clearCart}
                            className="text-xs text-rose-400 hover:text-rose-300 font-extrabold flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Kosongkan</span>
                          </button>
                        </div>

                        {/* List items */}
                        <div className="space-y-3">
                          {cart.map((cartItem) => (
                            <div 
                              key={cartItem.item.id}
                              className="p-4 rounded-2xl bg-slate-950/60 border border-blue-500/10 hover:border-blue-500/25 transition-all flex items-center justify-between gap-4"
                            >
                              <div className="flex-1 min-w-0">
                                <span className="text-[9px] px-1.5 py-0.5 bg-blue-500/10 text-blue-300 rounded-md font-bold uppercase tracking-wider inline-block mb-1">
                                  {cartItem.item.category === 'joko' ? 'JOKI' : 'GIFT GAMEPASS/ROBUX'}
                                </span>
                                <h5 className="font-extrabold text-white text-sm tracking-tight truncate">
                                  {cartItem.item.name}
                                </h5>
                                <p className="text-xs text-slate-400 mt-0.5">
                                  Harga: {formatRupiah(cartItem.item.price)}
                                </p>
                              </div>

                              <div className="flex flex-col items-end gap-2 shrink-0">
                                <span className="font-mono text-sm font-extrabold text-sky-400">
                                  {formatRupiah(cartItem.item.price * cartItem.quantity)}
                                </span>
                                
                                <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-lg p-0.5">
                                  <button
                                    onClick={() => updateQuantity(cartItem.item.id, -1)}
                                    className="w-6 h-6 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-400 flex items-center justify-center font-bold text-xs"
                                  >
                                    <Minus className="w-3.5 h-3.5" />
                                  </button>
                                  <span className="px-1.5 font-mono font-bold text-xs text-white">
                                    {cartItem.quantity}
                                  </span>
                                  <button
                                    onClick={() => updateQuantity(cartItem.item.id, 1)}
                                    className="w-6 h-6 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-400 flex items-center justify-center font-bold text-xs"
                                  >
                                    <Plus className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Order Summary box */}
                        <div className="p-4 rounded-2xl bg-blue-500/5 border border-blue-400/15 space-y-3 mt-6">
                          <h6 className="font-bold text-white text-xs uppercase tracking-wider">Rincian Total</h6>
                          <div className="flex justify-between text-xs text-slate-400">
                            <span>Subtotal Pesanan:</span>
                            <span>{formatRupiah(cartTotal)}</span>
                          </div>
                          <div className="flex justify-between text-xs text-slate-400">
                            <span>Biaya Admin / Layanan:</span>
                            <span className="text-emerald-400 font-bold">Rp 0 (Gratis)</span>
                          </div>
                          <div className="pt-2 border-t border-blue-500/15 flex justify-between items-center text-sm font-extrabold">
                            <span className="text-white">Total Pembayaran:</span>
                            <span className="text-lg text-sky-400 font-mono">{formatRupiah(cartTotal)}</span>
                          </div>
                        </div>

                        {/* Order Warnings & Disclaimers inside Cart */}
                        {hasJoko && (
                          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs flex gap-2">
                            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                            <p>
                              <span className="font-bold">Order Joko Terdeteksi:</span> Layanan Joko butuh login Roblox. Kamu wajib mengisi Username dan Password Roblox di form berikutnya.
                            </p>
                          </div>
                        )}
                        {hasGamepassOrRobux && !hasJoko && (
                          <div className="p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/25 text-blue-300 text-xs flex gap-2">
                            <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                            <p>
                              <span className="font-bold">Order Non-Joki Terdeteksi:</span> Layanan Gamepass/Robux membutuhkan Username Roblox untuk pengiriman, serta nomor WA kamu untuk dikonfirmasi.
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </>
                )}

                {/* STEP 2: DYNAMIC FORM VIEW */}
                {checkoutStep === 'form' && (
                  <form onSubmit={handleCheckoutSubmit} className="space-y-5">
                    <div className="bg-slate-950/40 p-4 rounded-2xl border border-slate-900/60 mb-2">
                      <span className="text-xs text-slate-400 block mb-1">Total Transaksi</span>
                      <span className="text-xl font-mono font-extrabold text-sky-400">{formatRupiah(cartTotal)}</span>
                      <span className="text-[10px] text-slate-400 block mt-1">Item dipesan: {cart.map(c => `${c.item.name} (${c.quantity}x)`).join(', ')}</span>
                    </div>

                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-800 pb-2">
                      Isi Data Pengiriman & Akun
                    </h4>

                    {/* FIELD: USERNAME ROBLOX (All cases) */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-extrabold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-blue-400" />
                        <span>Username Roblox</span>
                        <span className="text-rose-400 font-bold">*</span>
                      </label>
                      <input
                        type="text"
                        name="usernameRoblox"
                        value={formData.usernameRoblox}
                        onChange={handleInputChange}
                        placeholder="Contoh: EntongGamer99"
                        className={`w-full bg-[#050b18] text-sm text-slate-200 border rounded-xl p-3.5 outline-none transition-all duration-300 ${
                          errors.usernameRoblox 
                            ? 'border-rose-500 focus:border-rose-500 focus:ring-1 focus:ring-rose-500/30' 
                            : 'border-blue-500/20 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30'
                        }`}
                      />
                      {errors.usernameRoblox ? (
                        <p className="text-[11px] text-rose-400 font-bold flex items-center gap-1">
                          <span>⚠️</span> {errors.usernameRoblox}
                        </p>
                      ) : (
                        <p className="text-[10px] text-slate-500">
                          Pastikan username benar dan huruf besar/kecilnya sesuai.
                        </p>
                      )}
                    </div>

                    {/* FIELD: PASSWORD ROBLOX (Conditional) */}
                    {requiresPassword && (
                      <div className="space-y-1.5">
                        <label className="text-xs font-extrabold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                          <Key className="w-3.5 h-3.5 text-blue-400" />
                          <span>Password Roblox</span>
                          <span className="text-rose-400 font-bold">*</span>
                        </label>
                        <div className="relative">
                          <input
                            type={showPassword ? 'text' : 'password'}
                            name="passwordRoblox"
                            value={formData.passwordRoblox}
                            onChange={handleInputChange}
                            placeholder="Masukkan Password Akun Roblox Anda"
                            className={`w-full bg-[#050b18] text-sm text-slate-200 border rounded-xl p-3.5 pr-12 outline-none transition-all duration-300 ${
                              errors.passwordRoblox 
                                ? 'border-rose-500 focus:border-rose-500 focus:ring-1 focus:ring-rose-500/30' 
                                : 'border-blue-500/20 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30'
                            }`}
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                          >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                        {errors.passwordRoblox ? (
                          <p className="text-[11px] text-rose-400 font-bold flex items-center gap-1">
                            <span>⚠️</span> {errors.passwordRoblox}
                          </p>
                        ) : (
                          <p className="text-[10px] text-amber-400 font-semibold leading-relaxed">
                            🔒 Aman 100% rahasia dan langsung diproses aman. Harap nonaktifkan verifikasi 2 langkah (2FA) sementara demi kelancaran proses.
                          </p>
                        )}
                      </div>
                    )}

                    {/* FIELD: UANG SEKARANG DI GAME (Joko only) */}
                    {hasJoko && (
                      <div className="space-y-1.5">
                        <label className="text-xs font-extrabold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                          <DollarSign className="w-3.5 h-3.5 text-blue-400" />
                          <span>Uang Sekarang di Game</span>
                          <span className="text-rose-400 font-bold">*</span>
                        </label>
                        <input
                          type="text"
                          name="uangSekarang"
                          value={formData.uangSekarang}
                          onChange={handleInputChange}
                          placeholder="Contoh: 50 Juta Cash / 1M Cash CDID"
                          className={`w-full bg-[#050b18] text-sm text-slate-200 border rounded-xl p-3.5 outline-none transition-all duration-300 ${
                            errors.uangSekarang 
                              ? 'border-rose-500 focus:border-rose-500 focus:ring-1 focus:ring-rose-500/30' 
                              : 'border-blue-500/20 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30'
                          }`}
                        />
                        {errors.uangSekarang ? (
                          <p className="text-[11px] text-rose-400 font-bold flex items-center gap-1">
                            <span>⚠️</span> {errors.uangSekarang}
                          </p>
                        ) : (
                          <p className="text-[10px] text-slate-500">
                            Isi jumlah koin/cash yang sedang kamu miliki di dalam game sekarang.
                          </p>
                        )}
                      </div>
                    )}



                    {/* FIELD: USERNAME DISCORD (Always) */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-extrabold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                        <MessageSquare className="w-3.5 h-3.5 text-pink-400" />
                        <span>Username Discord Aktif</span>
                        <span className="text-rose-400 font-bold">*</span>
                      </label>
                      <input
                        type="text"
                        name="usernameDiscord"
                        value={formData.usernameDiscord}
                        onChange={handleInputChange}
                        placeholder="Contoh: @sientong.id atau username_kamu"
                        className={`w-full bg-[#050b18] text-sm text-slate-200 border rounded-xl p-3.5 outline-none transition-all duration-300 ${
                          errors.usernameDiscord 
                            ? 'border-rose-500 focus:border-rose-500 focus:ring-1 focus:ring-rose-500/30' 
                            : 'border-blue-500/20 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30'
                        }`}
                      />
                      {errors.usernameDiscord ? (
                        <p className="text-[11px] text-rose-400 font-bold flex items-center gap-1">
                          <span>⚠️</span> {errors.usernameDiscord}
                        </p>
                      ) : (
                        <div className="flex flex-col gap-1.5">
                          <p className="text-[10px] text-slate-500">
                            Isi username Discord Anda yang bisa dihubungi admin untuk konfirmasi transaksi.
                          </p>
                          <button
                            type="button"
                            onClick={() => setShowTutorialModal(true)}
                            className="self-start text-[11px] font-bold text-pink-400 hover:text-pink-300 transition-colors flex items-center gap-1 bg-pink-500/10 border border-pink-500/20 px-2.5 py-1 rounded-lg cursor-pointer"
                          >
                            <HelpCircle className="w-3 h-3" />
                            <span>Belum punya Discord? Klik Panduan Gampang Buat Akun Discord Anak-Anak! 📖✨</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {/* JOKO MANDATORY CODE DISCLOSURE */}
                    {hasJoko && (
                      <div className="p-3.5 rounded-xl bg-blue-500/5 border border-blue-400/15 text-xs text-sky-300 flex gap-2">
                        <Info className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                        <p>
                          ⚠️ Transaksi memuat item <span className="font-extrabold text-white">Joko</span>. Format order Discord otomatis akan menyematkan kode rahasia <span className="font-extrabold text-blue-400 text-sm">"Joko Cash"</span> untuk prioritas antrean pengerjaan kilat.
                        </p>
                      </div>
                    )}
                  </form>
                )}

              </div>

              {/* FOOTER ACTION BUTTONS OF DRAWER */}
              <div className="p-5 border-t border-blue-500/10 bg-[#040811]">
                
                {checkoutStep === 'cart' && cart.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-slate-400 font-semibold">Total Belanja:</span>
                      <span className="text-lg font-mono font-extrabold text-sky-400">{formatRupiah(cartTotal)}</span>
                    </div>
                    
                    <button
                      onClick={() => setCheckoutStep('form')}
                      className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-extrabold text-sm uppercase tracking-wider shadow-lg shadow-blue-500/25 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Lanjut ke Pengisian Formulir</span>
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                )}

                {checkoutStep === 'form' && (
                  <div className="space-y-3">
                    <div className="flex flex-col gap-2.5">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setCheckoutStep('cart')}
                          className="px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 font-bold text-xs uppercase tracking-wider transition-all hover:bg-slate-850 cursor-pointer flex items-center justify-center gap-1 shrink-0"
                        >
                          <ChevronLeft className="w-4 h-4" />
                          <span>Kembali</span>
                        </button>
                      </div>

                      {/* Discord DM Order Action */}
                      <button
                        type="button"
                        onClick={() => {
                          handleCheckoutSubmit();
                        }}
                        className="w-full py-4 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-pink-500/20 hover:shadow-pink-500/35 transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Kirim ke Discord DM (Sangat Mudah & Fast Respon ⚡)</span>
                      </button>

                      {/* Discord Guide helper link right inside the form! */}
                      <button
                        type="button"
                        onClick={() => setShowTutorialModal(true)}
                        className="w-full py-2.5 px-4 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-800/80 text-slate-400 hover:text-pink-300 font-bold text-[11px] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <HelpCircle className="w-3.5 h-3.5 text-pink-500 animate-pulse" />
                        <span>Belum punya Discord? Lihat panduan buat akun di sini (Cuma 1 Menit)</span>
                      </button>
                    </div>

                    <p className="text-[10px] text-center text-slate-500 mt-2">
                      Format order otomatis disalin ke clipboard untuk kenyamanan Anda.
                    </p>
                  </div>
                )}

              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* JOKI MANUAL PROCESSING WARNING MODAL */}
      <AnimatePresence>
        {showJokiWarning && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.85 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowJokiWarning(false)}
              className="absolute inset-0 bg-[#050505] backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-[#0b1329] border-2 border-amber-500/40 rounded-3xl p-6 sm:p-8 shadow-[0_0_40px_rgba(245,158,11,0.2)] text-center overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Decorative top warning light */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500" />
              
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.2)] shrink-0">
                <AlertTriangle className="w-7 h-7 text-amber-400 animate-pulse" />
              </div>

              <h3 className="text-xl font-extrabold text-white tracking-tight mb-2 shrink-0">
                ⚠️ Peringatan Layanan Joki
              </h3>
              
              <div className="overflow-y-auto space-y-4 mb-6 pr-1 text-left">
                <p className="text-xs text-slate-300 leading-relaxed font-medium">
                  Harap diperhatikan: Akun Joki Anda akan diproses secara <span className="text-amber-400 font-extrabold">MANUAL</span> oleh admin. Mohon sabar mengantre dan tidak login ke akun Roblox Anda selama proses pengerjaan demi kelancaran pengisian!
                </p>

                {jokiItemsEstimations.length > 0 && (
                  <div className="bg-[#050914] border border-amber-500/15 rounded-2xl p-4 space-y-3">
                    <h4 className="text-[11px] font-extrabold text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      <span>Estimasi Waktu Pengerjaan</span>
                    </h4>
                    <div className="space-y-2 border-b border-slate-800/60 pb-3">
                      {jokiItemsEstimations.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center text-xs">
                          <span className="text-slate-300 font-semibold">{item.name} {item.quantity > 1 ? `(x${item.quantity})` : ''}</span>
                          <span className="text-amber-300 bg-amber-500/10 px-2.5 py-0.5 rounded-lg border border-amber-500/20 font-bold">{item.estimation}</span>
                        </div>
                      ))}
                    </div>
                    <p className="text-[11px] text-amber-300/90 leading-relaxed">
                      ⚠️ <span className="font-extrabold text-white">BISA LEBIH CEPAT / LAMBAT:</span> Karena dikerjakan secara manual, waktu pengerjaan bisa lebih cepat bahkan lebih lambat dari estimasi di atas tergantung antrean orderan dan kondisi server game.
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-2.5 shrink-0">
                <button
                  onClick={handleJokiWarningNext}
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/25 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer text-center"
                >
                  <Check className="w-4 h-4" />
                  <span>Setuju, Lanjutkan Order</span>
                </button>

                <button
                  onClick={() => setShowJokiWarning(false)}
                  className="w-full py-3 px-6 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-400 font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Kembali & Edit Data
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* RULES JOKI ENTONG MODAL */}
      <AnimatePresence>
        {showJokiRulesModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.85 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowJokiRulesModal(false)}
              className="absolute inset-0 bg-[#050505] backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-[#0b1329] border-2 border-red-500/40 rounded-3xl p-6 sm:p-8 shadow-[0_0_40px_rgba(239,68,68,0.2)] text-center overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Decorative top warning light */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-500 via-rose-500 to-red-500" />
              
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center shadow-[0_0_15px_rgba(239,68,68,0.2)] shrink-0">
                <ShieldCheck className="w-7 h-7 text-red-400" />
              </div>

              <h3 className="text-xl font-extrabold text-white tracking-tight mb-2 shrink-0">
                🛡️ Rules Joki Entong
              </h3>
              
              <div className="overflow-y-auto space-y-3.5 mb-6 pr-1 text-left">
                <p className="text-xs text-slate-300 leading-relaxed font-bold border-b border-slate-800 pb-2">
                  Harap baca dan ikuti semua peraturan joki di bawah ini demi keamanan & kelancaran pengerjaan:
                </p>

                <div className="space-y-2.5">
                  <div className="p-3 bg-red-500/5 border border-red-500/10 rounded-xl flex gap-3 items-start">
                    <span className="text-base text-red-400 font-extrabold">1.</span>
                    <p className="text-xs text-slate-300 font-semibold leading-relaxed">
                      Dilarang pakai akunnya ketika proses <span className="text-red-400 font-extrabold">(2x tabrak joki hangus!)</span>
                    </p>
                  </div>

                  <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl flex gap-3 items-start">
                    <span className="text-base text-blue-400 font-extrabold">2.</span>
                    <p className="text-xs text-slate-300 font-semibold leading-relaxed">
                      Dilarang pakai uang selama proses tanpa seijin admin
                    </p>
                  </div>

                  <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl flex gap-3 items-start">
                    <span className="text-base text-blue-400 font-extrabold">3.</span>
                    <p className="text-xs text-slate-300 font-semibold leading-relaxed">
                      Dilarang Ganti Password atau ubah ke gift ketika sudah di proses
                    </p>
                  </div>

                  <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl flex gap-3 items-start">
                    <span className="text-base text-blue-400 font-extrabold">4.</span>
                    <p className="text-xs text-slate-300 font-semibold leading-relaxed">
                      Bertanya proses berlebihan akan diabaikan
                    </p>
                  </div>

                  <div className="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl flex gap-3 items-start">
                    <span className="text-base text-emerald-400 font-extrabold">5.</span>
                    <p className="text-xs text-slate-300 font-semibold leading-relaxed">
                      Mengikuti semua rules yang berlaku
                    </p>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800 text-[11px] text-slate-400 leading-relaxed italic mt-2">
                  💡 <span className="font-bold text-slate-300">Catatan:</span> Abaikan ketika akun terlihat offline, karena sering bug atau memang sengaja dimatiin (worker juga manusia).
                </div>
              </div>

              <div className="flex flex-col gap-2.5 shrink-0">
                <button
                  onClick={handleJokiRulesNext}
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-400 hover:to-rose-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-red-500/25 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer text-center"
                >
                  <Check className="w-4 h-4" />
                  <span>Saya Setuju dengan Peraturan Joki</span>
                </button>

                <button
                  onClick={() => setShowJokiRulesModal(false)}
                  className="w-full py-3 px-6 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-400 font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Kembali & Edit Data
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>



      {/* REFUND & POLICY AGREEMENT MODAL */}
      <AnimatePresence>
        {showRefundModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.85 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowRefundModal(false)}
              className="absolute inset-0 bg-[#050505] backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-[#0a0f1d] border-2 border-amber-500/50 rounded-3xl p-6 sm:p-8 shadow-[0_0_40px_rgba(245,158,11,0.25)] text-center overflow-hidden flex flex-col"
            >
              {/* Decorative top warning light */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500" />
              
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.2)]">
                <AlertTriangle className="w-7 h-7 text-amber-400" />
              </div>

              <h3 className="text-xl font-extrabold text-white tracking-tight mb-3">
                ⚠️ Konfirmasi Penting Pemesanan
              </h3>
              
              <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl text-left text-xs text-amber-200 leading-relaxed space-y-2.5 mb-6 font-semibold">
                <p className="text-center text-sm font-black text-amber-400">🚨 PERINGATAN KERAS 🚨</p>
                <p className="text-center">
                  "Orderan yang sudah dibayar tidak bisa di kembalikan uang atau di rubah ke produk lain!. pastikan kamu sudah yakin dan benar dengan produk yang kamu pilih!."
                </p>
              </div>

              <div className="flex flex-col gap-2.5 shrink-0">
                <button
                  onClick={handleRefundNext}
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/25 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer text-center"
                >
                  <Check className="w-4 h-4" />
                  <span>Saya Mengerti & Yakin (Lanjutkan)</span>
                </button>

                <button
                  onClick={() => setShowRefundModal(false)}
                  className="w-full py-3 px-6 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-400 font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Kembali & Edit Data
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ROBUX INSTANT DETAILS & WARNING MODAL */}
      <AnimatePresence>
        {showRobuxWarningModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.85 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setShowRobuxWarningModal(false);
                localStorage.setItem('has_seen_robux_warning', 'true');
              }}
              className="absolute inset-0 bg-[#02050e]/95 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className="relative w-full max-w-lg bg-[#0a0f1d] border-2 border-indigo-500/40 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(99,102,241,0.25)] text-center overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Decorative top yellow/indigo light */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-indigo-500 via-sky-400 to-indigo-500 animate-pulse" />
              
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.2)] shrink-0">
                <Coins className="w-8 h-8 text-indigo-400 animate-bounce" />
              </div>

              <h3 className="text-xl font-extrabold text-white tracking-tight mb-2 shrink-0">
                🪙 Info Penting Pembelian Robux Instant!
              </h3>
              <p className="text-xs text-indigo-300 font-bold tracking-wide uppercase shrink-0 mb-4 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-xl inline-block mx-auto">
                WAJIB BACA SEBELUM MEMBELI
              </p>
              
              <div className="overflow-y-auto space-y-4 mb-6 pr-1 text-left flex-1">
                <p className="text-xs text-slate-300 leading-relaxed font-semibold border-b border-indigo-500/15 pb-2">
                  Agar proses pengisian Robux berjalan lancar dan aman, mohon perhatikan ketentuan berikut:
                </p>

                <div className="space-y-3">
                  {/* Warning item 1 */}
                  <div className="p-3.5 bg-amber-500/5 border border-amber-500/10 rounded-2xl flex gap-3.5 items-start transition-all hover:bg-amber-500/10">
                    <span className="text-xl shrink-0">⚡</span>
                    <div>
                      <h4 className="text-xs font-black text-amber-300 uppercase tracking-wide">Matikan Verifikasi 2 Langkah (Email)</h4>
                      <p className="text-[11px] text-slate-300 font-medium leading-relaxed mt-0.5">
                        Harap <span className="text-amber-400 font-extrabold">mematikan Verifikasi 2 Langkah (2FA) / 2-Step Verification melalui Email</span> pada pengaturan keamanan akun Roblox Anda sementara agar transaksi bisa langsung diproses dengan cepat (kilat).
                      </p>
                    </div>
                  </div>

                  {/* Warning item 2 */}
                  <div className="p-3.5 bg-indigo-500/5 border border-indigo-500/10 rounded-2xl flex gap-3.5 items-start transition-all hover:bg-indigo-500/10">
                    <span className="text-xl shrink-0">📧</span>
                    <div>
                      <h4 className="text-xs font-black text-indigo-300 uppercase tracking-wide">Akun Wajib Verifikasi Email</h4>
                      <p className="text-[11px] text-slate-300 font-medium leading-relaxed mt-0.5">
                        Akun Roblox Anda <span className="text-indigo-300 font-extrabold">WAJIB memiliki email yang sudah terverifikasi (Verified Email)</span> sebelum melakukan order demi keamanan bersama.
                      </p>
                    </div>
                  </div>

                  {/* Warning item 3 */}
                  <div className="p-3.5 bg-blue-500/5 border border-blue-500/10 rounded-2xl flex gap-3.5 items-start transition-all hover:bg-blue-500/10">
                    <span className="text-xl shrink-0">🎂</span>
                    <div>
                      <h4 className="text-xs font-black text-blue-300 uppercase tracking-wide">Direkomendasikan Akun Berumur 13+</h4>
                      <p className="text-[11px] text-slate-300 font-medium leading-relaxed mt-0.5">
                        Sangat direkomendasikan akun Roblox Anda berstatus <span className="text-blue-300 font-extrabold">13+ (Age 13 or older)</span> agar proses transfer robux lebih stabil dan terhindar dari filter Roblox.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-indigo-500/5 rounded-2xl border border-indigo-500/10 text-[10px] text-indigo-300 leading-relaxed font-medium mt-1">
                  💡 <span className="font-extrabold uppercase">Mengapa ini penting?</span> Verifikasi 2 langkah yang menyala akan memperlambat login admin kami karena harus meminta kode OTP berulang kali, sehingga orderan Anda akan tertunda.
                </div>
              </div>

              <div className="flex flex-col gap-2.5 shrink-0">
                <button
                  onClick={() => {
                    setShowRobuxWarningModal(false);
                    localStorage.setItem('has_seen_robux_warning', 'true');
                  }}
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-400 hover:to-blue-500 text-white font-black text-xs uppercase tracking-widest shadow-lg shadow-indigo-500/25 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer text-center"
                >
                  <Check className="w-4 h-4" />
                  <span>Saya Paham, Saya Siap Nonaktifkan 2FA!</span>
                </button>

                <button
                  onClick={() => {
                    setShowRobuxWarningModal(false);
                    localStorage.setItem('has_seen_robux_warning', 'true');
                  }}
                  className="w-full py-3 px-6 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-400 font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Tutup Panduan Ini
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* DISCORD TUTORIAL MODAL FOR KIDS */}
      <AnimatePresence>
        {showTutorialModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowTutorialModal(false)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-lg bg-slate-900/90 border border-[#5865F2]/30 rounded-3xl p-6 shadow-[0_20px_50px_rgba(88,101,242,0.15)] backdrop-blur-xl z-10 overflow-hidden text-left"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#5865F2] to-[#00d2ff]" />
              <button 
                onClick={() => setShowTutorialModal(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 hover:bg-white/5 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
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
              <div className="space-y-4 mb-6">
                <div className="flex gap-3 items-start p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                  <div className="w-6 h-6 rounded-full bg-[#5865F2] text-white flex items-center justify-center shrink-0 mt-0.5 font-black text-xs shadow-md">1</div>
                  <div>
                    <span className="block text-xs sm:text-sm font-black text-[#5865F2] uppercase tracking-wide brightness-150 mb-1">Download Aplikasi Discord</span>
                    <span className="block text-[11px] sm:text-xs text-slate-300 font-medium leading-relaxed">Buka PlayStore (Android) atau AppStore (iPhone/iPad). Cari aplikasi bernama <strong>"Discord"</strong> yang logonya warna biru. Klik <strong>Install/Download</strong>.</span>
                  </div>
                </div>
                <div className="flex gap-3 items-start p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                  <div className="w-6 h-6 rounded-full bg-[#5865F2] text-white flex items-center justify-center shrink-0 mt-0.5 font-black text-xs shadow-md">2</div>
                  <div>
                    <span className="block text-xs sm:text-sm font-black text-[#5865F2] uppercase tracking-wide brightness-150 mb-1">Buat Akun / Register</span>
                    <span className="block text-[11px] sm:text-xs text-slate-300 font-medium leading-relaxed">Buka aplikasi Discord, pilih <strong>Register / Daftar</strong>. Masukkan nama kamu, umur, email, dan buat password.</span>
                  </div>
                </div>
                <div className="flex gap-3 items-start p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                  <div className="w-6 h-6 rounded-full bg-[#5865F2] text-white flex items-center justify-center shrink-0 mt-0.5 font-black text-xs shadow-md">3</div>
                  <div>
                    <span className="block text-xs sm:text-sm font-black text-[#5865F2] uppercase tracking-wide brightness-150 mb-1">Klik Link Invite Server</span>
                    <span className="block text-[11px] sm:text-xs text-slate-300 font-medium leading-relaxed">Kembali ke website ini, dan klik tombol <strong>"Join Discord Server"</strong> di halaman depan.</span>
                  </div>
                </div>
                <div className="flex gap-3 items-start p-3 bg-white/[0.02] border border-white/5 rounded-xl border-l-2 border-l-pink-500">
                  <div className="w-6 h-6 rounded-full bg-pink-500 text-white flex items-center justify-center shrink-0 mt-0.5 font-black text-xs shadow-md">4</div>
                  <div>
                    <span className="block text-xs sm:text-sm font-black text-pink-400 uppercase tracking-wide mb-1">Buka Tiket Untuk Order</span>
                    <span className="block text-[11px] sm:text-xs text-slate-300 font-medium leading-relaxed">Setelah masuk, cari ruangan bernama <strong>#💬・buat-tiket-order</strong> lalu pencet tombol buat tiket untuk chat langsung sama admin!</span>
                  </div>
                </div>
              </div>
              <a
                href="https://www.youtube.com/watch?v=4FlamFZyRsM"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 px-4 mb-4 bg-red-500/10 hover:bg-red-500/20 text-red-500 hover:text-red-400 text-xs font-bold rounded-xl active:scale-95 transition-all border border-red-500/30 cursor-pointer text-center"
              >
                <MonitorPlay className="w-4 h-4" />
                <span>Nonton Video Tutorial di YouTube</span>
              </a>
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
      {/* DISCORD REDIRECT & COPY-PASTE MODAL */}
      <AnimatePresence>
        {showDiscordModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.9 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDiscordModal(false)}
              className="absolute inset-0 bg-[#020617]/95 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-[#0b0e1e] border-2 border-[#5865F2]/30 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(88,101,242,0.25)] flex flex-col max-h-[90vh] text-center overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#5865F2] via-purple-500 to-indigo-500" />
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-tr from-[#5865F2]/20 to-purple-500/20 border border-[#5865F2]/30 flex items-center justify-center shadow-[0_0_15px_rgba(88,101,242,0.3)]">
                <MessageSquare className="w-8 h-8 text-[#5865F2]" />
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mb-2">
                Langkah Terakhir! 🚀
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5 font-medium px-2">
                Silakan ikuti panduan gampang ini agar orderanmu cepat diproses admin!
              </p>
              <div className="flex flex-col gap-3 mb-5 text-left shrink-0">
                <div className="bg-[#5865F2]/10 border border-[#5865F2]/20 p-3.5 rounded-2xl flex gap-3 items-center shadow-inner">
                  <div className="w-8 h-8 rounded-full bg-[#5865F2] flex items-center justify-center text-white font-black text-sm shrink-0 shadow-md">1</div>
                  <p className="text-xs text-slate-200 font-medium leading-snug">
                    Format order sudah <span className="text-emerald-400 font-extrabold">Otomatis Disalin</span> ke HP/PC kamu. Cek kolom di bawah jika ingin lihat!
                  </p>
                </div>
                <div className="bg-[#5865F2]/10 border border-[#5865F2]/20 p-3.5 rounded-2xl flex gap-3 items-center shadow-inner">
                  <div className="w-8 h-8 rounded-full bg-[#5865F2] flex items-center justify-center text-white font-black text-sm shrink-0 shadow-md">2</div>
                  <p className="text-xs text-slate-200 font-medium leading-snug">
                    Klik tombol <span className="text-[#5865F2] font-extrabold">"Buka Discord Toko Entong"</span> di bawah.
                  </p>
                </div>
                <div className="bg-[#5865F2]/10 border border-[#5865F2]/20 p-3.5 rounded-2xl flex gap-3 items-center shadow-inner">
                  <div className="w-8 h-8 rounded-full bg-[#5865F2] flex items-center justify-center text-white font-black text-sm shrink-0 shadow-md">3</div>
                  <p className="text-xs text-slate-200 font-medium leading-snug">
                    Di chat Discord (buat tiket), <span className="text-white font-extrabold">Tekan & Tahan</span> di kolom pesan, lalu pilih <span className="text-sky-400 font-extrabold">TEMPEL / PASTE</span> dan langsung kirim!
                  </p>
                </div>
              </div>
              <div className="relative text-left bg-slate-950 rounded-2xl p-4 border border-slate-800/80 mb-5 overflow-hidden">
                <p className="text-[10px] uppercase font-bold text-slate-500 mb-1.5 tracking-wider flex items-center gap-1">
                  <span>Isi Format Order</span>
                  <span>(Bisa diedit/disalin manual juga)</span>
                </p>
                <textarea
                  readOnly
                  value={generatedOrderText}
                  onClick={(e) => {
                    const target = e.target as HTMLTextAreaElement;
                    target.select();
                  }}
                  className="w-full bg-transparent text-xs text-slate-300 font-mono h-24 whitespace-pre-wrap outline-none border-none resize-none select-all leading-relaxed focus:ring-0"
                />
                <div className="absolute bottom-2 right-2">
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-md transition-all duration-300 border ${isCopied ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" : "bg-slate-900 border-slate-800 text-slate-500"}`}>
                    {isCopied ? "Tersalin!" : "Klik kolom untuk block semua"}
                  </span>
                </div>
              </div>
              <div className="space-y-2.5 mt-auto">
                <button
                  type="button"
                  onClick={handleManualCopy}
                  className={`w-full py-3 px-6 rounded-xl border font-extrabold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer ${isCopied ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400 animate-pulse" : "bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-400 hover:to-pink-500 border-pink-500/30 text-white shadow-md shadow-pink-500/15"}`}
                >
                  {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{isCopied ? "Format Berhasil Disalin! 👍" : "1. Salin Format Order"}</span>
                </button>
                <a
                  href="https://discord.gg/P4rWrF5rF"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#5865F2] to-indigo-600 hover:from-indigo-500 hover:to-[#5865F2] text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-[#5865F2]/25 transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer text-center"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>2. Buka Discord Toko Entong</span>
                </a>
                <button
                  onClick={() => setShowDiscordModal(false)}
                  className="w-full py-2 px-6 rounded-xl bg-slate-900 hover:bg-slate-850 border border-slate-800/80 text-slate-400 hover:text-slate-300 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
                >
                  Kembali ke Toko
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SHOP CLOSED MODAL */}
      <AnimatePresence>
        {showShopClosedModal && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.9 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#020617]/95 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-[#0d0a1a] border-2 border-red-500/30 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(239,68,68,0.25)] flex flex-col text-center overflow-hidden"
            >
              {/* Decorative top red line */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-500 via-rose-500 to-red-600" />
              
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center shadow-[0_0_15px_rgba(239,68,68,0.25)]">
                <Clock className="w-8 h-8 text-red-400" />
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mb-2">
                Toko Sudah Tutup 😴🌙
              </h3>
              
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6 font-medium px-1">
                Maaf, saat ini toko kami sedang tutup. Silakan chat admin atau klik tombol di bawah untuk tetap melanjutkan order dengan waktu proses menyesuaikan saat toko buka kembali!
              </p>

              {/* Shop Hours Status */}
              <div className="bg-[#05030a] rounded-2xl p-4 border border-red-500/10 mb-6 text-left space-y-2.5">
                <div className="flex justify-between items-center text-xs text-slate-400">
                  <span>Status Toko:</span>
                  <span className="font-extrabold text-red-400 uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                    Tutup Sementara
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs text-slate-400 border-t border-slate-900 pt-2.5">
                  <span>Jam Operasional:</span>
                  <span className="font-bold text-white">09:00 - 23:00 WIB</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5">
                <button
                  onClick={() => {
                    setHasDismissedClosedModal(true);
                    setShowShopClosedModal(false);
                    setToastMessage('📝 Anda dapat tetap membuat pesanan, pesanan akan diproses saat toko buka!');
                  }}
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/25 transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer text-center"
                >
                  <Check className="w-4 h-4" />
                  <span>Lanjutkan Order & Menunggu</span>
                </button>

                <a
                  href="https://discord.gg/m/sientong.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-md shadow-pink-500/25 transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer text-center"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Silahkan Chat (Hubungi Admin)</span>
                </a>

                <button
                  onClick={() => {
                    setHasDismissedClosedModal(true);
                    setShowShopClosedModal(false);
                  }}
                  className="w-full py-2.5 px-6 rounded-xl bg-slate-900 hover:bg-slate-850 border border-slate-800/80 text-slate-400 hover:text-slate-300 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
                >
                  Tutup & Lihat-Lihat Saja
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
