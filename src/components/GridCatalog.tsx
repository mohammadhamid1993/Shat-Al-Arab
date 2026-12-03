import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, ShoppingBag, RotateCw, Check } from 'lucide-react';
import type { Meal, CartItem } from '../types';
import { SafeImage } from './SafeImage';

interface GridCatalogProps {
  meals: Meal[];
  favorites: string[];
  onToggleFavorite: (mealId: string) => void;
  cart: CartItem[];
  onAddToCart: (meal: Meal, prepOption?: string) => void;
  onInspectOnWheel: (meal: Meal) => void;
}

const GridFishCard: React.FC<{
  meal: Meal;
  index: number;
  isFav: boolean;
  qtyInCart: number;
  onToggleFavorite: () => void;
  onAddToCart: (prepOption?: string) => void;
  onInspectOnWheel: () => void;
}> = ({
  meal,
  index,
  isFav,
  qtyInCart,
  onToggleFavorite,
  onAddToCart,
  onInspectOnWheel,
}) => {
  const [flipped, setFlipped] = useState(false);
  const [prep, setPrep] = useState(meal.prepOptions?.[0] || '');

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay: Math.min(index * 0.04, 0.24) }}
      className="perspective-1200 h-[360px] sm:h-[385px]"
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 22 }}
        className="relative w-full h-full preserve-3d"
      >
        {/* Front Face */}
        <div className="absolute inset-0 backface-hidden rounded-3xl bg-white border border-black/[0.07] shadow-[0_8px_24px_rgba(28,28,30,0.06)] p-4 flex flex-col justify-between">
          <div>
            <div className="relative flex items-center justify-center mb-3">
              <button
                type="button"
                onClick={onInspectOnWheel}
                className="w-36 h-36 sm:w-40 sm:h-40 rounded-full p-1.5 bg-[#F7F6F4] shadow-inner overflow-hidden cursor-pointer transition-transform hover:scale-105"
                aria-label={`عرض ${meal.name}`}
              >
                <SafeImage
                  src={meal.image}
                  alt={meal.name}
                  eager={index < 6}
                  className="w-full h-full rounded-full object-cover"
                />
              </button>

              <button
                type="button"
                onClick={onToggleFavorite}
                aria-label="المفضلة"
                className={`absolute top-0 left-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                  isFav
                    ? 'bg-[#FCE5DA] text-[#F44E1A]'
                    : 'bg-[#F7F6F4] text-[#767470] hover:text-[#1C1C1E]'
                }`}
              >
                <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
              </button>

              <button
                type="button"
                onClick={() => setFlipped(true)}
                aria-label="المكونات والتحضير"
                className="absolute top-0 right-0 w-10 h-10 rounded-full bg-[#F7F6F4] text-[#767470] hover:text-[#F44E1A] flex items-center justify-center transition-colors cursor-pointer"
              >
                <RotateCw className="w-4 h-4" />
              </button>
            </div>

            <div className="text-[11px] font-bold text-[#767470] flex items-center gap-1.5 mb-1">
              <span>{meal.origin || 'بحري'}</span>
              <span aria-hidden="true">·</span>
              <span
                className={
                  meal.cookingState?.includes('غير مطبوخ')
                    ? 'text-[#0E7490]'
                    : 'text-[#F44E1A]'
                }
              >
                {meal.cookingState || 'مطبوخ'}
              </span>
            </div>

            <h3
              onClick={onInspectOnWheel}
              className="text-base font-extrabold text-[#1C1C1E] leading-snug line-clamp-2 cursor-pointer hover:text-[#F44E1A] transition-colors"
            >
              {meal.name}
            </h3>
          </div>

          <div className="flex items-center justify-between gap-2 pt-3 border-t border-black/[0.06]">
            <div className="tabular-nums">
              <span className="text-base font-black text-[#F44E1A]">
                {meal.price.toLocaleString('en-US')}
              </span>
              <span className="text-[11px] font-bold text-[#767470] mr-1">
                د.ع{meal.unit ? `/${meal.unit}` : ''}
              </span>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => onAddToCart(prep)}
              className={`h-10 px-3.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                qtyInCart > 0
                  ? 'bg-[#F44E1A] text-white shadow-sm'
                  : 'border border-[#F44E1A]/45 text-[#F44E1A] hover:bg-[#F44E1A] hover:text-white'
              }`}
            >
              <span>{qtyInCart > 0 ? `في السلة (${qtyInCart})` : 'أضف'}</span>
              <ShoppingBag className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        </div>

        {/* Back Face (3D Flipped Ingredients & Prep Selector) */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl bg-white border border-black/[0.08] shadow-[0_12px_30px_rgba(28,28,30,0.09)] p-4 flex flex-col justify-between overflow-y-auto no-scrollbar">
          <div>
            <div className="flex items-center justify-between pb-2 border-b border-black/[0.06]">
              <span className="text-xs font-extrabold text-[#1C1C1E] truncate">
                {meal.name}
              </span>
              <button
                type="button"
                onClick={() => setFlipped(false)}
                className="text-xs font-bold text-[#767470] hover:text-[#1C1C1E] flex items-center gap-1 cursor-pointer shrink-0"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>رجوع</span>
              </button>
            </div>

            {meal.ingredients && (
              <p className="mt-2.5 text-xs text-[#767470] leading-relaxed">
                {meal.ingredients.join(' · ')}
              </p>
            )}

            {meal.prepOptions && meal.prepOptions.length > 0 && (
              <div className="mt-3 flex flex-col gap-1.5">
                {meal.prepOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setPrep(opt)}
                    className={`w-full text-right px-2.5 py-1.5 rounded-lg text-[11px] font-bold flex items-center justify-between cursor-pointer ${
                      prep === opt
                        ? 'bg-[#FCE5DA] text-[#F44E1A]'
                        : 'bg-[#F7F6F4] text-[#1C1C1E]'
                    }`}
                  >
                    <span className="truncate">{opt}</span>
                    {prep === opt && <Check className="w-3 h-3 shrink-0" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              onAddToCart(prep);
              setFlipped(false);
            }}
            className="mt-3 w-full h-10 rounded-full bg-[#F44E1A] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>أضف للسلة</span>
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export const GridCatalog: React.FC<GridCatalogProps> = ({
  meals,
  favorites,
  onToggleFavorite,
  cart,
  onAddToCart,
  onInspectOnWheel,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 py-3">
      {meals.map((meal, index) => {
        const qtyInCart = cart
          .filter((c) => c.mealId === meal.id)
          .reduce((s, c) => s + c.qty, 0);

        return (
          <GridFishCard
            key={meal.id}
            meal={meal}
            index={index}
            isFav={favorites.includes(meal.id)}
            qtyInCart={qtyInCart}
            onToggleFavorite={() => onToggleFavorite(meal.id)}
            onAddToCart={(prep) => onAddToCart(meal, prep)}
            onInspectOnWheel={() => onInspectOnWheel(meal)}
          />
        );
      })}
    </div>
  );
};
