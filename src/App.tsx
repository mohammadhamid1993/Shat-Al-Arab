import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  Heart,
  LayoutGrid,
  GalleryVerticalEnd,
  Store,
  X,
  Fish,
} from 'lucide-react';
import type {
  ActiveTab,
  CartItem,
  CookingFilter,
  Meal,
  MenuData,
  ViewMode,
} from './types';
import {
  ADMIN_DATA_KEY,
  CACHE_KEY,
  CART_KEY,
  DEFAULT_MENU_DATA,
  FAVORITES_KEY,
} from './data/defaultMenu';
import { WheelStage } from './components/WheelStage';
import { GridCatalog } from './components/GridCatalog';
import { QuickAddDrawer } from './components/QuickAddDrawer';
import { CartSheet } from './components/CartSheet';
import { InfoView } from './components/InfoView';

function normalizeArabic(text: string): string {
  return String(text || '')
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .trim();
}

function loadInitialMenuSync(): MenuData {
  try {
    const adminRaw = localStorage.getItem(ADMIN_DATA_KEY);
    if (adminRaw) {
      const parsed = JSON.parse(adminRaw);
      if (parsed?.restaurant && Array.isArray(parsed.meals)) return parsed;
    }
    const cacheRaw = localStorage.getItem(CACHE_KEY);
    if (cacheRaw) {
      const parsed = JSON.parse(cacheRaw);
      if (parsed?.restaurant && Array.isArray(parsed.meals)) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_MENU_DATA;
}

export default function App() {
  const [menuData, setMenuData] = useState<MenuData>(() => loadInitialMenuSync());
  const [activeTab, setActiveTab] = useState<ActiveTab>('menu');
  const [viewMode, setViewMode] = useState<ViewMode>('wheel');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [cookingFilter, setCookingFilter] = useState<CookingFilter>('all');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMealId, setSelectedMealId] = useState<string>(
    () => loadInitialMenuSync().meals[0]?.id || ''
  );

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(FAVORITES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [drawerMeal, setDrawerMeal] = useState<{
    meal: Meal;
    prepOption?: string;
  } | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    const adminExists = (() => {
      try {
        return Boolean(localStorage.getItem(ADMIN_DATA_KEY));
      } catch {
        return false;
      }
    })();
    if (adminExists) return;

    fetch('./menu.json', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (json?.restaurant && Array.isArray(json.meals)) {
          setMenuData(json);
          try {
            localStorage.setItem(CACHE_KEY, JSON.stringify(json));
          } catch {
            // ignore
          }
        }
      })
      .catch(() => {
        // fallback to DEFAULT_MENU_DATA already loaded
      });
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      // ignore
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const visibleMeals = useMemo(
    () =>
      (menuData.meals || [])
        .filter((m) => m.visible !== false)
        .sort((a, b) => (a.order ?? 999) - (b.order ?? 999)),
    [menuData.meals]
  );

  const filteredMeals = useMemo(() => {
    const q = normalizeArabic(searchQuery);
    return visibleMeals.filter((meal) => {
      if (selectedCategoryId !== 'all' && meal.categoryId !== selectedCategoryId) {
        return false;
      }
      if (cookingFilter === 'cooked' && meal.cookingState !== 'مطبوخ') return false;
      if (cookingFilter === 'raw' && !meal.cookingState?.includes('غير مطبوخ'))
        return false;
      if (cookingFilter === 'marine' && meal.origin !== 'بحري') return false;
      if (cookingFilter === 'river' && meal.origin !== 'نهري') return false;

      if (q) {
        const hay = normalizeArabic(
          `${meal.name} ${meal.description} ${meal.origin || ''} ${meal.cookingState || ''}`
        );
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [visibleMeals, selectedCategoryId, cookingFilter, searchQuery]);

  const activeWheelMeal = useMemo(() => {
    return (
      filteredMeals.find((m) => m.id === selectedMealId) ||
      filteredMeals[0] ||
      visibleMeals[0]
    );
  }, [filteredMeals, selectedMealId, visibleMeals]);

  const activeCategoryTitle = useMemo(() => {
    if (activeTab === 'favorites') return 'المفضلة';
    if (activeTab === 'info') return menuData.restaurant.nameAr;
    if (selectedCategoryId === 'all') return menuData.restaurant.nameAr;
    const cat = menuData.categories.find((c) => c.id === selectedCategoryId);
    return cat ? cat.name : menuData.restaurant.nameAr;
  }, [activeTab, selectedCategoryId, menuData]);

  const toggleFavorite = (mealId: string) => {
    setFavorites((prev) =>
      prev.includes(mealId) ? prev.filter((id) => id !== mealId) : [...prev, mealId]
    );
  };

  const addToCart = (meal: Meal, prepOption?: string) => {
    const resolvedPrep = prepOption || meal.prepOptions?.[0] || undefined;
    setCart((prev) => {
      const idx = prev.findIndex(
        (c) => c.mealId === meal.id && (c.prepOption || '') === (resolvedPrep || '')
      );
      if (idx === -1) {
        return [...prev, { mealId: meal.id, qty: 1, prepOption: resolvedPrep }];
      }
      return prev.map((c, i) => (i === idx ? { ...c, qty: c.qty + 1 } : c));
    });
    setDrawerMeal({ meal, prepOption: resolvedPrep });
  };

  const updateCartQty = (
    mealId: string,
    prepOption: string | undefined,
    delta: number
  ) => {
    setCart((prev) => {
      const next = prev
        .map((c) =>
          c.mealId === mealId && (c.prepOption || '') === (prepOption || '')
            ? { ...c, qty: c.qty + delta }
            : c
        )
        .filter((c) => c.qty > 0);
      return next;
    });
  };

  const changeDrawerPrep = (
    mealId: string,
    oldPrep: string | undefined,
    newPrep: string
  ) => {
    if ((oldPrep || '') === newPrep) return;
    setCart((prev) => {
      const oldIdx = prev.findIndex(
        (c) => c.mealId === mealId && (c.prepOption || '') === (oldPrep || '')
      );
      if (oldIdx === -1) return prev;
      const oldQty = prev[oldIdx].qty;
      const withoutOld = prev.filter((_, i) => i !== oldIdx);
      const targetIdx = withoutOld.findIndex(
        (c) => c.mealId === mealId && (c.prepOption || '') === newPrep
      );
      if (targetIdx !== -1) {
        return withoutOld.map((c, i) =>
          i === targetIdx ? { ...c, qty: c.qty + oldQty } : c
        );
      }
      return [...withoutOld, { mealId, qty: oldQty, prepOption: newPrep }];
    });
    setDrawerMeal((curr) => (curr ? { ...curr, prepOption: newPrep } : null));
  };

  const removeCartItem = (mealId: string, prepOption: string | undefined) => {
    setCart((prev) =>
      prev.filter(
        (c) => !(c.mealId === mealId && (c.prepOption || '') === (prepOption || ''))
      )
    );
  };

  const favoriteMeals = useMemo(
    () => visibleMeals.filter((m) => favorites.includes(m.id)),
    [visibleMeals, favorites]
  );

  const subFilters: { id: CookingFilter; label: string }[] = [
    { id: 'all', label: 'الكل' },
    { id: 'cooked', label: 'مطبوخ' },
    { id: 'raw', label: 'غير مطبوخ (طازج)' },
    { id: 'marine', label: 'بحري' },
    { id: 'river', label: 'نهري' },
  ];

  return (
    <div className="h-dvh bg-[#F7F6F4] text-[#1C1C1E] flex flex-col overflow-hidden">
      {/* Fixed Top Bar (<= 52px for mobile sticky cap compliance) */}
      <header className="shrink-0 z-40 h-[52px] bg-[#F7F6F4]/95 backdrop-blur-md border-b border-black/[0.06]">
        <div className="max-w-6xl mx-auto h-full px-3 sm:px-6 flex items-center justify-between gap-3">
          {/* Zone 1: Brand Wordmark + Info Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('menu')}
              className="flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span className="w-8 h-8 rounded-full bg-[#FCE5DA] text-[#F44E1A] flex items-center justify-center">
                <Fish className="w-4 h-4" />
              </span>
              <span className="font-display text-base sm:text-lg font-black tracking-tight text-[#1C1C1E]">
                {menuData.restaurant.nameAr}
              </span>
            </button>
          </div>

          {/* Zone 2: Active Category Title (Dribbble center slot) */}
          <div className="hidden sm:block text-sm font-extrabold text-[#1C1C1E] truncate max-w-[240px]">
            {activeCategoryTitle}
          </div>

          {/* Zone 3: Dribbble View Mode Switcher (80 Wheel | 00 Grid) + Quick Actions */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => {
                setActiveTab('menu');
                setSearchOpen((s) => !s);
              }}
              aria-label="بحث في المنيو"
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                searchOpen
                  ? 'bg-[#FCE5DA] text-[#F44E1A]'
                  : 'text-[#767470] hover:text-[#1C1C1E]'
              }`}
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() =>
                setActiveTab((prev) => (prev === 'favorites' ? 'menu' : 'favorites'))
              }
              aria-label="المفضلة"
              className={`relative w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                activeTab === 'favorites'
                  ? 'bg-[#FCE5DA] text-[#F44E1A]'
                  : 'text-[#767470] hover:text-[#1C1C1E]'
              }`}
            >
              <Heart
                className={`w-4 h-4 ${activeTab === 'favorites' ? 'fill-current' : ''}`}
              />
              {favorites.length > 0 && (
                <span className="absolute top-1.5 left-1.5 min-w-[15px] h-[15px] px-1 rounded-full bg-[#F44E1A] text-white text-[9px] font-black tabular-nums flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab((prev) => (prev === 'info' ? 'menu' : 'info'))}
              aria-label="معلومات المطعم"
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                activeTab === 'info'
                  ? 'bg-[#FCE5DA] text-[#F44E1A]'
                  : 'text-[#767470] hover:text-[#1C1C1E]'
              }`}
            >
              <Store className="w-4 h-4" />
            </button>

            {/* Dribbble Signature View Switcher (Wheel Stage vs Grid View) */}
            <div className="flex items-center bg-[#EFECE8] rounded-xl p-0.5 mr-1">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('menu');
                  setViewMode('wheel');
                }}
                aria-label="العرض الدوّار"
                className={`w-9 h-8 rounded-[10px] flex items-center justify-center transition-all cursor-pointer ${
                  viewMode === 'wheel' && activeTab === 'menu'
                    ? 'bg-white text-[#1C1C1E] shadow-xs'
                    : 'text-[#767470]'
                }`}
              >
                <GalleryVerticalEnd className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('menu');
                  setViewMode('grid');
                }}
                aria-label="عرض الشبكة"
                className={`w-9 h-8 rounded-[10px] flex items-center justify-center transition-all cursor-pointer ${
                  viewMode === 'grid' && activeTab === 'menu'
                    ? 'bg-white text-[#1C1C1E] shadow-xs'
                    : 'text-[#767470]'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Independently Scrollable Main Content Container */}
      <main className="flex-1 overflow-y-auto overscroll-contain w-full pb-[82px]">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 pt-2">
        {/* Search Drawer */}
        <AnimatePresence>
          {searchOpen && activeTab === 'menu' && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="mb-3"
            >
              <div className="relative flex items-center">
                <Search className="w-4 h-4 text-[#767470] absolute right-3.5 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحث عن زبيدي، صبور، مسكوف، كطان، روبيان، أو سمك طازج..."
                  className="w-full h-11 pr-10 pl-10 rounded-2xl bg-white border border-black/[0.08] text-sm focus:outline-none focus:border-[#F44E1A]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="مسح البحث"
                    className="absolute left-2 w-8 h-8 rounded-full flex items-center justify-center text-[#767470] hover:text-[#1C1C1E] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {activeTab === 'menu' && (
          <>
            {/* Dribbble-Style Top Horizontal Sub-Filter Tabs (Cooked / Uncooked / Marine / River) */}
            <div className="flex items-center justify-between gap-4 border-b border-black/[0.06] pb-2 overflow-x-auto no-scrollbar">
              <div className="flex items-center gap-4 sm:gap-7">
                {subFilters.map((tab) => {
                  const active = cookingFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setCookingFilter(tab.id)}
                      className={`relative py-1.5 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        active
                          ? 'text-[#1C1C1E]'
                          : 'text-[#8E8C88] hover:text-[#1C1C1E]'
                      }`}
                    >
                      <span>{tab.label}</span>
                      {active && (
                        <motion.span
                          layoutId="subfilter-underline"
                          className="absolute bottom-0 right-0 left-0 h-[2.5px] rounded-full bg-[#F44E1A]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <span className="hidden md:inline text-xs font-bold text-[#767470] tabular-nums whitespace-nowrap">
                {filteredMeals.length} صنف متوفر
              </span>
            </div>

            {/* Category Selector Strip */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-3">
              <button
                type="button"
                onClick={() => setSelectedCategoryId('all')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  selectedCategoryId === 'all'
                    ? 'bg-[#1C1C1E] text-white'
                    : 'bg-white text-[#767470] border border-black/[0.06] hover:text-[#1C1C1E]'
                }`}
              >
                كل الأقسام
              </button>
              {menuData.categories.map((cat) => {
                const active = selectedCategoryId === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategoryId(cat.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1C1C1E] text-white'
                        : 'bg-white text-[#767470] border border-black/[0.06] hover:text-[#1C1C1E]'
                    }`}
                  >
                    {cat.name}
                  </button>
                );
              })}
            </div>

            {/* Empty State OR Wheel / Grid View */}
            {filteredMeals.length === 0 ? (
              <div className="bg-white rounded-3xl border border-black/[0.06] p-12 text-center space-y-3 my-4">
                <p className="text-sm font-bold text-[#767470]">
                  لا توجد أصناف مطابقة للبحث أو التصفية الحالية
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategoryId('all');
                    setCookingFilter('all');
                    setSearchQuery('');
                  }}
                  className="px-5 py-2.5 rounded-full bg-[#F44E1A] text-white text-xs font-bold cursor-pointer"
                >
                  عرض كل الأسماك
                </button>
              </div>
            ) : (
              <AnimatePresence mode="wait">
                {viewMode === 'wheel' && activeWheelMeal ? (
                  <motion.div
                    key="wheel-view"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <WheelStage
                      meals={filteredMeals}
                      selectedMeal={activeWheelMeal}
                      onSelectMeal={(meal) => setSelectedMealId(meal.id)}
                      favorites={favorites}
                      onToggleFavorite={toggleFavorite}
                      cart={cart}
                      onAddToCart={addToCart}
                      onEditCartItem={(meal) => {
                        const existing = cart.find((c) => c.mealId === meal.id);
                        setDrawerMeal({
                          meal,
                          prepOption: existing?.prepOption || meal.prepOptions?.[0],
                        });
                      }}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="grid-view"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <GridCatalog
                      meals={filteredMeals}
                      favorites={favorites}
                      onToggleFavorite={toggleFavorite}
                      cart={cart}
                      onAddToCart={addToCart}
                      onInspectOnWheel={(meal) => {
                        setSelectedMealId(meal.id);
                        setViewMode('wheel');
                      }}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </>
        )}

        {activeTab === 'favorites' && (
          <div className="py-3">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xl font-extrabold text-[#1C1C1E]">
                أسماكي المفضلة
              </h2>
              <button
                type="button"
                onClick={() => setActiveTab('menu')}
                className="text-xs font-bold text-[#F44E1A] cursor-pointer"
              >
                العودة للمنيو
              </button>
            </div>
            {favoriteMeals.length === 0 ? (
              <div className="bg-white rounded-3xl border border-black/[0.06] p-12 text-center space-y-3">
                <p className="text-sm font-bold text-[#767470]">
                  قائمة المفضلة فارغة حالياً
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('menu')}
                  className="px-5 py-2.5 rounded-full bg-[#F44E1A] text-white text-xs font-bold cursor-pointer"
                >
                  تصفح المنيو
                </button>
              </div>
            ) : (
              <GridCatalog
                meals={favoriteMeals}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
                cart={cart}
                onAddToCart={addToCart}
                onInspectOnWheel={(meal) => {
                  setSelectedMealId(meal.id);
                  setActiveTab('menu');
                  setViewMode('wheel');
                }}
              />
            )}
          </div>
        )}

        {activeTab === 'info' && <InfoView restaurant={menuData.restaurant} />}
        </div>
      </main>

      {/* Bottom Quick-Add Drawer & Split Action Dock */}
      <QuickAddDrawer
        drawerMeal={drawerMeal}
        cart={cart}
        allMeals={visibleMeals}
        onCloseDrawer={() => setDrawerMeal(null)}
        onUpdateQty={updateCartQty}
        onChangePrep={changeDrawerPrep}
        onGoToCart={() => setCartOpen(true)}
      />

      {/* Full Cart & WhatsApp Checkout Drawer */}
      <CartSheet
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        meals={visibleMeals}
        restaurant={menuData.restaurant}
        onUpdateQty={updateCartQty}
        onRemoveItem={removeCartItem}
        onClearCart={() => {
          setCart([]);
          setDrawerMeal(null);
        }}
        onNotify={showToast}
      />

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            className="fixed bottom-16 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-[#1C1C1E] text-white text-xs font-bold shadow-xl whitespace-nowrap"
            role="status"
          >
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
