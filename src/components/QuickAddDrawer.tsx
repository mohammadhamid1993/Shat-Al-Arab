import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, X, Minus, Plus } from 'lucide-react';
import type { Meal, CartItem } from '../types';
import { SafeImage } from './SafeImage';

interface QuickAddDrawerProps {
  drawerMeal: { meal: Meal; prepOption?: string } | null;
  cart: CartItem[];
  allMeals: Meal[];
  onCloseDrawer: () => void;
  onUpdateQty: (mealId: string, prepOption: string | undefined, delta: number) => void;
  onChangePrep: (mealId: string, oldPrep: string | undefined, newPrep: string) => void;
  onGoToCart: () => void;
}

export const QuickAddDrawer: React.FC<QuickAddDrawerProps> = ({
  drawerMeal,
  cart,
  allMeals,
  onCloseDrawer,
  onUpdateQty,
  onChangePrep,
  onGoToCart,
}) => {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = cart.reduce((sum, item) => {
    const m = allMeals.find((x) => x.id === item.mealId);
    return sum + (m ? m.price * item.qty : 0);
  }, 0);

  const activeEntry = drawerMeal
    ? cart.find(
        (c) =>
          c.mealId === drawerMeal.meal.id &&
          (c.prepOption || '') === (drawerMeal.prepOption || '')
      )
    : null;

  const activeQty = activeEntry ? activeEntry.qty : 0;
  const activeLineTotal = drawerMeal ? drawerMeal.meal.price * activeQty : 0;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 pointer-events-none">
      <div className="max-w-5xl mx-auto px-0 sm:px-6">
        {/* Dribbble Quick-Add Pop-Up Drawer (Screenshots 3 & 4) */}
        <AnimatePresence>
          {drawerMeal && activeQty > 0 && (
            <motion.div
              initial={{ y: 90, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 90, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              className="pointer-events-auto bg-white rounded-t-[28px] border-t border-x border-black/[0.07] shadow-[0_-16px_40px_rgba(28,28,30,0.12)] px-5 pt-4 pb-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-16 h-16 rounded-full p-1 bg-[#F7F6F4] shrink-0 shadow-sm">
                    <SafeImage
                      src={drawerMeal.meal.image}
                      alt={drawerMeal.meal.name}
                      eager
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-base font-extrabold text-[#1C1C1E] truncate">
                      {drawerMeal.meal.name}
                    </h4>
                    <div className="text-xs font-bold text-[#767470] mt-0.5">
                      {drawerMeal.meal.origin || 'بحري'} · {drawerMeal.meal.cookingState || 'مطبوخ'}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onCloseDrawer}
                  aria-label="إغلاق"
                  className="w-9 h-9 rounded-full flex items-center justify-center text-[#767470] hover:text-[#1C1C1E] hover:bg-[#F7F6F4] transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {drawerMeal.meal.prepOptions && drawerMeal.meal.prepOptions.length > 0 && (
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar mt-3 pb-1">
                  {drawerMeal.meal.prepOptions.map((opt) => {
                    const isSelected = (drawerMeal.prepOption || '') === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          onChangePrep(drawerMeal.meal.id, drawerMeal.prepOption, opt)
                        }
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-[#FCE5DA] text-[#F44E1A]'
                            : 'bg-[#F7F6F4] text-[#767470] hover:text-[#1C1C1E]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="flex items-center justify-between gap-4 mt-4 pt-3 border-t border-black/[0.06]">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateQty(drawerMeal.meal.id, drawerMeal.prepOption, -1)
                    }
                    aria-label="إنقاص الكمية"
                    className="w-10 h-10 rounded-full bg-[#EFECE8] text-[#1C1C1E] flex items-center justify-center hover:bg-[#E5E1DC] cursor-pointer active:scale-90 transition-transform"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-lg font-extrabold text-[#1C1C1E] tabular-nums min-w-[24px] text-center">
                    {activeQty}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateQty(drawerMeal.meal.id, drawerMeal.prepOption, 1)
                    }
                    aria-label="زيادة الكمية"
                    className="w-10 h-10 rounded-full bg-[#EFECE8] text-[#1C1C1E] flex items-center justify-center hover:bg-[#E5E1DC] cursor-pointer active:scale-90 transition-transform"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <div className="text-left tabular-nums">
                  <span className="text-xl font-black text-[#F44E1A]">
                    {activeLineTotal.toLocaleString('en-US')}
                  </span>
                  <span className="text-xs font-bold text-[#F44E1A] mr-1">د.ع</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Dock: Split Bar (when drawer open) OR Single "Go to 🛍" Dock */}
        <div className="pointer-events-auto min-h-[54px] pb-[env(safe-area-inset-bottom,0px)] flex overflow-hidden sm:rounded-t-2xl shadow-[0_-4px_20px_rgba(0,0,0,0.08)] bg-[#F7F6F4]">
          {drawerMeal && activeQty > 0 ? (
            <>
              <button
                type="button"
                onClick={onCloseDrawer}
                className="flex-1 bg-[#4A4A4C] hover:bg-[#3A3A3C] text-white font-bold text-sm flex items-center justify-center transition-colors cursor-pointer whitespace-nowrap"
              >
                مواصلة الطلب
              </button>
              <button
                type="button"
                onClick={() => {
                  onCloseDrawer();
                  onGoToCart();
                }}
                className="flex-1 bg-[#F44E1A] hover:brightness-105 text-white font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap"
              >
                <span>الذهاب للسلة</span>
                <ShoppingBag className="w-4 h-4" />
                <span className="tabular-nums text-xs opacity-90">({totalCount})</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onGoToCart}
              className={`w-full font-bold text-sm flex items-center justify-center gap-2.5 transition-colors cursor-pointer whitespace-nowrap ${
                totalCount > 0
                  ? 'bg-[#F44E1A] text-white hover:brightness-105'
                  : 'bg-[#D8D6D2] text-[#5E5C58] hover:bg-[#CECCC7]'
              }`}
            >
              <span>الذهاب للسلة</span>
              <ShoppingBag className="w-4 h-4" />
              {totalCount > 0 && (
                <span className="tabular-nums text-xs font-extrabold bg-white/20 px-2 py-0.5 rounded-full">
                  {totalCount} · {totalAmount.toLocaleString('en-US')} د.ع
                </span>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
