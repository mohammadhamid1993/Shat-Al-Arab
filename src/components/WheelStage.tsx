import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Heart,
  ShoppingBag,
  ListFilter,
  RotateCw,
  Pencil,
  Check,
  ChevronUp,
  ChevronDown,
} from 'lucide-react';
import type { Meal, CartItem } from '../types';
import { SafeImage } from './SafeImage';

interface WheelStageProps {
  meals: Meal[];
  selectedMeal: Meal;
  onSelectMeal: (meal: Meal) => void;
  favorites: string[];
  onToggleFavorite: (mealId: string) => void;
  cart: CartItem[];
  onAddToCart: (meal: Meal, prepOption?: string) => void;
  onEditCartItem: (meal: Meal) => void;
}

export const WheelStage: React.FC<WheelStageProps> = ({
  meals,
  selectedMeal,
  onSelectMeal,
  favorites,
  onToggleFavorite,
  cart,
  onAddToCart,
  onEditCartItem,
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [rotationAngle, setRotationAngle] = useState(0);
  const [selectedPrep, setSelectedPrep] = useState<string>(
    selectedMeal.prepOptions?.[0] || ''
  );
  const [chosenMenuId, setChosenMenuId] = useState<string | null>(null);

  useEffect(() => {
    setIsFlipped(false);
    setSelectedPrep(selectedMeal.prepOptions?.[0] || '');
  }, [selectedMeal.id]);

  const handleSelectWithSpin = (meal: Meal, idx: number) => {
    const currentIdx = meals.findIndex((m) => m.id === selectedMeal.id);
    const delta = idx - currentIdx;
    setRotationAngle((prev) => prev + (delta !== 0 ? delta * 65 : 45));
    setChosenMenuId(null);
    onSelectMeal(meal);
  };

  const handleStep = (dir: -1 | 1) => {
    if (meals.length <= 1) return;
    const currentIdx = meals.findIndex((m) => m.id === selectedMeal.id);
    const nextIdx = (currentIdx + dir + meals.length) % meals.length;
    handleSelectWithSpin(meals[nextIdx], nextIdx);
  };

  const isFav = favorites.includes(selectedMeal.id);
  const cartQtyForMeal = (id: string) =>
    cart.filter((c) => c.mealId === id).reduce((s, c) => s + c.qty, 0);

  const activeCartQty = cartQtyForMeal(selectedMeal.id);

  return (
    <div className="relative flex flex-col lg:grid lg:grid-cols-12 lg:items-center gap-6 lg:gap-10 py-2 sm:py-4">
      {/* Main Interactive Stage: Vertical Rail + Rotating Circular Platter */}
      <div className="lg:col-span-7 relative flex items-center justify-between gap-2 sm:gap-5 min-h-[300px] sm:min-h-[370px] lg:min-h-[430px]">
        {/* Vertical Circular Thumbnail Rail (Dribbble Signature) */}
        <div className="relative z-20 flex flex-col items-center gap-1.5 shrink-0">
          {meals.length > 4 && (
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="الطبق السابق"
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#767470] hover:text-[#1C1C1E] hover:bg-white/80 transition-colors cursor-pointer"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
          )}

          <div className="flex flex-col items-center gap-3 max-h-[310px] sm:max-h-[360px] overflow-y-auto no-scrollbar py-2 px-1.5">
            {meals.map((meal, idx) => {
              const isActive = meal.id === selectedMeal.id;
              const qtyInCart = cartQtyForMeal(meal.id);
              const showChosenDrawer =
                (isActive && qtyInCart > 0) || chosenMenuId === meal.id;

              return (
                <div key={meal.id} className="relative flex items-center">
                  <motion.button
                    type="button"
                    onClick={() => {
                      if (isActive && qtyInCart > 0) {
                        setChosenMenuId(chosenMenuId === meal.id ? null : meal.id);
                      } else {
                        handleSelectWithSpin(meal, idx);
                      }
                    }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={meal.name}
                    aria-pressed={isActive}
                    className={`relative w-[54px] h-[54px] sm:w-[62px] sm:h-[62px] rounded-full p-[3px] transition-shadow cursor-pointer ${
                      isActive
                        ? 'ring-2 ring-[#1C1C1E] ring-offset-2 ring-offset-[#F7F6F4] bg-white shadow-md'
                        : 'bg-white/75 opacity-75 hover:opacity-100 shadow-sm'
                    }`}
                  >
                    <SafeImage
                      src={meal.image}
                      alt={meal.name}
                      eager={idx < 6}
                      className="w-full h-full rounded-full object-cover"
                    />
                    {qtyInCart > 0 && (
                      <span className="absolute -top-1 -left-1 min-w-[20px] h-5 px-1 rounded-full bg-[#F44E1A] text-white text-[10px] font-extrabold tabular-nums flex items-center justify-center shadow">
                        {qtyInCart}
                      </span>
                    )}
                  </motion.button>

                  {/* Dribbble Screenshot 5 "Chosen + Edit" sliding pill */}
                  <AnimatePresence>
                    {showChosenDrawer && (
                      <motion.div
                        initial={{ opacity: 0, x: 14, scale: 0.9 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 10, scale: 0.92 }}
                        transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                        className="absolute right-[68px] sm:right-[76px] z-30 flex items-center gap-2 bg-[#FCE5DA] border border-[#F44E1A]/20 rounded-2xl px-3 py-2 shadow-[0_10px_24px_rgba(244,78,26,0.16)] whitespace-nowrap"
                      >
                        <span className="text-xs font-bold text-[#1C1C1E]">
                          تم الاختيار ({qtyInCart})
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onEditCartItem(meal);
                          }}
                          aria-label="تعديل الكمية"
                          className="w-8 h-8 rounded-xl bg-white/90 text-[#F44E1A] flex items-center justify-center shadow-sm hover:bg-white cursor-pointer transition-transform active:scale-90"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {meals.length > 4 && (
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="الطبق التالي"
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#767470] hover:text-[#1C1C1E] hover:bg-white/80 transition-colors cursor-pointer"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Massive Rotating Circular Platter with 3D Flip */}
        <div className="relative flex-1 flex items-center justify-center perspective-1200">
          <motion.div
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ type: 'spring', stiffness: 180, damping: 22 }}
            className="relative w-[256px] h-[256px] sm:w-[330px] sm:h-[330px] lg:w-[400px] lg:h-[400px] preserve-3d"
          >
            {/* Front Face: Spinning Culinary Plate */}
            <div className="absolute inset-0 backface-hidden flex items-center justify-center">
              <div className="relative w-full h-full rounded-full p-2 bg-white shadow-[0_24px_56px_rgba(28,28,30,0.15)] border border-black/[0.04]">
                <motion.div
                  key={selectedMeal.id}
                  initial={{ opacity: 0.4, scale: 0.88, rotate: rotationAngle - 40 }}
                  animate={{ opacity: 1, scale: 1, rotate: rotationAngle }}
                  transition={{ type: 'spring', stiffness: 165, damping: 20 }}
                  className="w-full h-full rounded-full overflow-hidden"
                >
                  <SafeImage
                    src={selectedMeal.image}
                    alt={selectedMeal.name}
                    eager
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* Quick 3D Flip Trigger on Platter Edge */}
                <button
                  type="button"
                  onClick={() => setIsFlipped(true)}
                  aria-label="عرض المكونات وطريقة التحضير"
                  className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5 w-11 h-11 rounded-full bg-white/95 backdrop-blur-md text-[#1C1C1E] shadow-lg border border-black/10 flex items-center justify-center hover:text-[#F44E1A] transition-colors cursor-pointer active:scale-90"
                >
                  <RotateCw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Back Face: 3D Flipped Ingredients & Basra Prep/Cleaning Card */}
            <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-[32px] bg-white border border-black/[0.08] shadow-[0_24px_56px_rgba(28,28,30,0.14)] p-4 sm:p-6 flex flex-col justify-between overflow-y-auto no-scrollbar">
              <div>
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-black/[0.06]">
                  <span className="text-xs font-bold text-[#F44E1A]">
                    {selectedMeal.origin || 'بحري'} · {selectedMeal.cookingState || 'مطبوخ'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsFlipped(false)}
                    className="text-xs font-bold text-[#767470] hover:text-[#1C1C1E] flex items-center gap-1 cursor-pointer py-1 px-2"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>عودة للطبق</span>
                  </button>
                </div>

                {selectedMeal.ingredients && selectedMeal.ingredients.length > 0 && (
                  <div className="mt-3">
                    <h4 className="text-xs font-extrabold text-[#1C1C1E] mb-1.5">
                      المكونات والتفاصيل
                    </h4>
                    <p className="text-xs sm:text-sm text-[#767470] leading-relaxed">
                      {selectedMeal.ingredients.join(' · ')}
                    </p>
                  </div>
                )}

                {selectedMeal.prepOptions && selectedMeal.prepOptions.length > 0 && (
                  <div className="mt-3.5">
                    <h4 className="text-xs font-extrabold text-[#1C1C1E] mb-2">
                      {selectedMeal.cookingState?.includes('غير مطبوخ')
                        ? 'اختر طريقة التنظيف والتجهيز'
                        : 'اختر طريقة التحضير'}
                    </h4>
                    <div className="flex flex-col gap-1.5">
                      {selectedMeal.prepOptions.map((opt) => {
                        const activeOpt = selectedPrep === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setSelectedPrep(opt)}
                            className={`w-full text-right px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-between transition-colors cursor-pointer ${
                              activeOpt
                                ? 'bg-[#FCE5DA] text-[#F44E1A]'
                                : 'bg-[#F7F6F4] text-[#1C1C1E] hover:bg-[#EFECE8]'
                            }`}
                          >
                            <span className="truncate">{opt}</span>
                            {activeOpt && <Check className="w-3.5 h-3.5 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(selectedMeal, selectedPrep);
                  setIsFlipped(false);
                }}
                className="mt-3 w-full h-10 rounded-full bg-[#F44E1A] text-white text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-sm hover:brightness-105 cursor-pointer active:scale-95 transition-transform"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>اعتماد وإضافة للسلة</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Dish Details Column (Matches Dribbble Layout Below/Beside Platter) */}
      <div className="lg:col-span-5 flex flex-col gap-3.5 px-1 sm:px-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedMeal.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-3"
          >
            {/* Unboxed Metadata Line */}
            <div className="flex items-center gap-2 text-xs font-bold text-[#767470]">
              <span>{selectedMeal.origin || 'بحري'}</span>
              <span aria-hidden="true">·</span>
              <span
                className={
                  selectedMeal.cookingState?.includes('غير مطبوخ')
                    ? 'text-[#0E7490]'
                    : 'text-[#F44E1A]'
                }
              >
                {selectedMeal.cookingState || 'مطبوخ'}
              </span>
              {selectedMeal.unit && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>الوحدة: {selectedMeal.unit}</span>
                </>
              )}
            </div>

            {/* Dish Title + Heart Button */}
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1C1C1E] leading-tight text-balance">
                {selectedMeal.name}
              </h2>
              <motion.button
                type="button"
                whileTap={{ scale: 0.8 }}
                onClick={() => onToggleFavorite(selectedMeal.id)}
                aria-label={isFav ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
                aria-pressed={isFav}
                className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                  isFav
                    ? 'bg-[#FCE5DA] text-[#F44E1A]'
                    : 'bg-white text-[#767470] hover:text-[#1C1C1E] border border-black/[0.07]'
                }`}
              >
                <Heart className={`w-5 h-5 ${isFav ? 'fill-current' : ''}`} />
              </motion.button>
            </div>

            {/* Ingredients / 3D Flip Trigger */}
            <div>
              <button
                type="button"
                onClick={() => setIsFlipped((f) => !f)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#767470] hover:text-[#F44E1A] transition-colors cursor-pointer py-1"
              >
                <ListFilter className="w-3.5 h-3.5" />
                <span>
                  {isFlipped ? 'عرض صورة الطبق' : 'المكونات وطريقة التحضير / التنظيف'}
                </span>
              </button>
            </div>

            {/* Price + Signature Dribbble "Add to 🛍" Pill Button */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl sm:text-[28px] font-black text-[#F44E1A] tabular-nums tracking-tight">
                  {selectedMeal.price.toLocaleString('en-US')}
                </span>
                <span className="text-sm font-bold text-[#F44E1A]">
                  د.ع {selectedMeal.unit ? `/ ${selectedMeal.unit}` : ''}
                </span>
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => onAddToCart(selectedMeal, selectedPrep)}
                className="h-11 px-5 rounded-full border border-[#F44E1A]/50 bg-white text-[#F44E1A] hover:bg-[#F44E1A] hover:text-white font-bold text-sm inline-flex items-center gap-2 shadow-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>
                  {activeCartQty > 0 ? `أضف للسلة (${activeCartQty})` : 'أضف للسلة'}
                </span>
                <ShoppingBag className="w-4 h-4" />
              </motion.button>
            </div>

            {/* Quick Prep Option Chips if available */}
            {selectedMeal.prepOptions && selectedMeal.prepOptions.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                {selectedMeal.prepOptions.map((opt) => {
                  const active = selectedPrep === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSelectedPrep(opt)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#1C1C1E] text-white'
                          : 'bg-[#EFECE8] text-[#767470] hover:text-[#1C1C1E]'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Description */}
            <p className="text-sm sm:text-[15px] text-[#6B6965] leading-relaxed pt-1">
              {selectedMeal.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
