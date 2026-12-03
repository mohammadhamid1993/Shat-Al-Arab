import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Trash2,
  Minus,
  Plus,
  UtensilsCrossed,
  ShoppingBag,
  Bike,
  MessageCircle,
} from 'lucide-react';
import type { CartItem, Meal, OrderType, RestaurantInfo } from '../types';
import { SafeImage } from './SafeImage';

interface CartSheetProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  meals: Meal[];
  restaurant: RestaurantInfo;
  onUpdateQty: (mealId: string, prepOption: string | undefined, delta: number) => void;
  onRemoveItem: (mealId: string, prepOption: string | undefined) => void;
  onClearCart: () => void;
  onNotify: (msg: string) => void;
}

function formatWhatsappIntl(phone: string): string {
  let digits = String(phone || '07726151606').replace(/\D/g, '');
  if (!digits) digits = '07726151606';
  if (digits.startsWith('00')) digits = digits.slice(2);
  if (digits.startsWith('0')) digits = '964' + digits.slice(1);
  else if (/^7\d{9}$/.test(digits)) digits = '964' + digits;
  return digits;
}

export const CartSheet: React.FC<CartSheetProps> = ({
  isOpen,
  onClose,
  cart,
  meals,
  restaurant,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onNotify,
}) => {
  const [orderType, setOrderType] = useState<OrderType>('dinein');
  const [tableNo, setTableNo] = useState('');
  const [pickupInfo, setPickupInfo] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{ phone?: string; address?: string }>({});

  const resolvedItems = cart
    .map((entry) => {
      const meal = meals.find((m) => m.id === entry.mealId);
      return meal ? { entry, meal } : null;
    })
    .filter((x): x is { entry: CartItem; meal: Meal } => x !== null);

  const subtotal = resolvedItems.reduce(
    (sum, item) => sum + item.meal.price * item.entry.qty,
    0
  );
  const deliveryFee =
    orderType === 'delivery' && resolvedItems.length > 0
      ? Number(restaurant.deliveryFee) || 0
      : 0;
  const grandTotal = subtotal + deliveryFee;

  const handleSubmitWhatsApp = () => {
    if (!resolvedItems.length) {
      onNotify('السلة فارغة حالياً');
      return;
    }

    if (orderType === 'delivery') {
      const nextErr: { phone?: string; address?: string } = {};
      if (phone.replace(/\D/g, '').length < 7) {
        nextErr.phone = 'يرجى إدخال رقم هاتف صحيح للتوصيل';
      }
      if (!address.trim()) {
        nextErr.address = 'يرجى إدخال عنوان التوصيل في البصرة';
      }
      if (nextErr.phone || nextErr.address) {
        setErrors(nextErr);
        onNotify('يرجى إكمال بيانات التوصيل');
        return;
      }
    }

    const orderTypeLabel =
      orderType === 'delivery'
        ? 'توصيل'
        : orderType === 'takeaway'
          ? 'استلام سفري'
          : 'داخل الصالة';

    const lines = [
      `طلب جديد - ${restaurant.nameAr} | ${restaurant.nameEn}`,
      `نوع الطلب: ${orderTypeLabel}`,
    ];

    if (orderType === 'dinein' && tableNo.trim()) {
      lines.push(`رقم الطاولة: ${tableNo.trim()}`);
    }
    if (orderType === 'takeaway' && pickupInfo.trim()) {
      lines.push(`بيانات الاستلام: ${pickupInfo.trim()}`);
    }
    if (orderType === 'delivery') {
      lines.push(`رقم الهاتف: ${phone.trim()}`);
      lines.push(`عنوان التوصيل: ${address.trim()}`);
    }

    lines.push('----------------');
    lines.push('تفاصيل الطلب:');
    resolvedItems.forEach(({ entry, meal }) => {
      const lineSum = meal.price * entry.qty;
      const prepTag = entry.prepOption ? ` (${entry.prepOption})` : '';
      lines.push(
        `• ${meal.name}${prepTag} × ${entry.qty} = ${lineSum.toLocaleString('en-US')} د.ع`
      );
    });
    lines.push('----------------');
    lines.push(`مجموع الطلب: ${subtotal.toLocaleString('en-US')} د.ع`);
    if (orderType === 'delivery') {
      lines.push(`سعر التوصيل: ${deliveryFee.toLocaleString('en-US')} د.ع`);
    }
    lines.push(`الإجمالي النهائي: ${grandTotal.toLocaleString('en-US')} د.ع`);

    if (notes.trim()) {
      lines.push(`ملاحظات: ${notes.trim()}`);
    }

    const waNumber = formatWhatsappIntl(restaurant.whatsapp);
    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(lines.join('\n'))}`;

    const a = document.createElement('a');
    a.href = waUrl;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => a.remove(), 150);

    onClearCart();
    onClose();
    onNotify('تم تجهيز الطلب وإرساله عبر واتساب');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end items-end sm:items-stretch">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/45 backdrop-blur-xs"
          />

          <motion.div
            initial={{ y: '100%', opacity: 0.7 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0.7 }}
            transition={{ type: 'spring', stiffness: 290, damping: 30 }}
            className="relative z-10 w-full sm:max-w-lg bg-[#F7F6F4] rounded-t-[28px] sm:rounded-none sm:rounded-r-[28px] max-h-[92dvh] sm:max-h-full sm:h-full flex flex-col shadow-2xl overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-label="سلة الطلب"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-white border-b border-black/[0.06] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <h2 className="text-lg font-extrabold text-[#1C1C1E]">سلة الطلب</h2>
                {resolvedItems.length > 0 && (
                  <span className="text-xs font-bold text-[#F44E1A] tabular-nums">
                    ({resolvedItems.reduce((s, x) => s + x.entry.qty, 0)} أصناف)
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                {resolvedItems.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="h-9 px-3 rounded-xl bg-red-50 text-red-700 text-xs font-bold inline-flex items-center gap-1 hover:bg-red-100 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>إفراغ</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="إغلاق السلة"
                  className="w-10 h-10 rounded-full bg-[#F7F6F4] text-[#1C1C1E] flex items-center justify-center hover:bg-[#EFECE8] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
              {resolvedItems.length === 0 ? (
                <div className="bg-white rounded-3xl border border-black/[0.06] p-10 text-center space-y-3">
                  <div className="w-14 h-14 mx-auto rounded-full bg-[#F7F6F4] text-[#767470] flex items-center justify-center">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-bold text-[#767470]">سلة الطلب فارغة حالياً</p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2.5 rounded-full bg-[#F44E1A] text-white text-xs font-bold cursor-pointer"
                  >
                    تصفح أسماك مطعم شط العرب
                  </button>
                </div>
              ) : (
                <>
                  {/* Items */}
                  <div className="space-y-2.5">
                    {resolvedItems.map(({ entry, meal }) => (
                      <div
                        key={`${meal.id}-${entry.prepOption || ''}`}
                        className="bg-white rounded-2xl border border-black/[0.06] p-3 flex items-center gap-3"
                      >
                        <div className="w-14 h-14 rounded-full bg-[#F7F6F4] p-0.5 shrink-0">
                          <SafeImage
                            src={meal.image}
                            alt={meal.name}
                            eager
                            className="w-full h-full rounded-full object-cover"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-extrabold text-[#1C1C1E] truncate">
                            {meal.name}
                          </h3>
                          {entry.prepOption && (
                            <p className="text-[11px] font-bold text-[#767470] truncate">
                              {entry.prepOption}
                            </p>
                          )}
                          <div className="text-xs font-black text-[#F44E1A] tabular-nums mt-0.5">
                            {(meal.price * entry.qty).toLocaleString('en-US')} د.ع
                          </div>
                        </div>

                        <div className="flex flex-col items-end gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => onRemoveItem(meal.id, entry.prepOption)}
                            aria-label="حذف الصنف"
                            className="text-[#767470] hover:text-red-600 p-1 cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                          <div className="flex items-center gap-1.5 bg-[#F7F6F4] rounded-full p-1">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(meal.id, entry.prepOption, 1)}
                              aria-label="زيادة"
                              className="w-7 h-7 rounded-full bg-white text-[#1C1C1E] flex items-center justify-center shadow-xs cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-xs font-extrabold tabular-nums min-w-[18px] text-center">
                              {entry.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(meal.id, entry.prepOption, -1)}
                              aria-label="إنقاص"
                              className="w-7 h-7 rounded-full bg-white text-[#1C1C1E] flex items-center justify-center shadow-xs cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Order Type & Details */}
                  <div className="bg-white rounded-2xl border border-black/[0.06] p-4 space-y-3">
                    <h3 className="text-sm font-extrabold text-[#1C1C1E]">نوع الطلب</h3>

                    <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#F7F6F4] rounded-xl">
                      <button
                        type="button"
                        onClick={() => setOrderType('dinein')}
                        className={`min-h-[42px] px-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                          orderType === 'dinein'
                            ? 'bg-[#F44E1A] text-white shadow-xs'
                            : 'text-[#767470] hover:text-[#1C1C1E]'
                        }`}
                      >
                        <UtensilsCrossed className="w-3.5 h-3.5 shrink-0" />
                        <span>داخل الصالة</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setOrderType('takeaway')}
                        className={`min-h-[42px] px-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                          orderType === 'takeaway'
                            ? 'bg-[#F44E1A] text-white shadow-xs'
                            : 'text-[#767470] hover:text-[#1C1C1E]'
                        }`}
                      >
                        <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                        <span>سفري</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setOrderType('delivery')}
                        className={`min-h-[42px] px-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                          orderType === 'delivery'
                            ? 'bg-[#F44E1A] text-white shadow-xs'
                            : 'text-[#767470] hover:text-[#1C1C1E]'
                        }`}
                      >
                        <Bike className="w-3.5 h-3.5 shrink-0" />
                        <span>توصيل</span>
                      </button>
                    </div>

                    {orderType === 'dinein' && (
                      <div>
                        <label className="block text-xs font-bold text-[#1C1C1E] mb-1">
                          رقم الطاولة (اختياري)
                        </label>
                        <input
                          type="text"
                          value={tableNo}
                          onChange={(e) => setTableNo(e.target.value)}
                          placeholder="مثال: طاولة 5 — إطلالة الشط"
                          className="w-full h-10 px-3 rounded-xl bg-[#F7F6F4] border border-black/[0.08] text-sm focus:outline-none focus:border-[#F44E1A]"
                        />
                      </div>
                    )}

                    {orderType === 'takeaway' && (
                      <div>
                        <label className="block text-xs font-bold text-[#1C1C1E] mb-1">
                          الاسم أو وقت الاستلام (اختياري)
                        </label>
                        <input
                          type="text"
                          value={pickupInfo}
                          onChange={(e) => setPickupInfo(e.target.value)}
                          placeholder="مثال: أبو محمد — بعد 25 دقيقة"
                          className="w-full h-10 px-3 rounded-xl bg-[#F7F6F4] border border-black/[0.08] text-sm focus:outline-none focus:border-[#F44E1A]"
                        />
                      </div>
                    )}

                    {orderType === 'delivery' && (
                      <div className="space-y-2.5">
                        <div>
                          <label className="block text-xs font-bold text-[#1C1C1E] mb-1">
                            رقم الهاتف <span className="text-red-600">*</span>
                          </label>
                          <input
                            type="tel"
                            dir="ltr"
                            value={phone}
                            onChange={(e) => {
                              setPhone(e.target.value);
                              setErrors((prev) => ({ ...prev, phone: undefined }));
                            }}
                            placeholder="077XXXXXXXX"
                            className={`w-full h-10 px-3 rounded-xl bg-[#F7F6F4] border text-sm focus:outline-none ${
                              errors.phone
                                ? 'border-red-500'
                                : 'border-black/[0.08] focus:border-[#F44E1A]'
                            }`}
                          />
                          {errors.phone && (
                            <p className="text-[11px] font-bold text-red-600 mt-1">
                              {errors.phone}
                            </p>
                          )}
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-[#1C1C1E] mb-1">
                            عنوان التوصيل في البصرة <span className="text-red-600">*</span>
                          </label>
                          <input
                            type="text"
                            value={address}
                            onChange={(e) => {
                              setAddress(e.target.value);
                              setErrors((prev) => ({ ...prev, address: undefined }));
                            }}
                            placeholder="المنطقة، الشارع، أقرب نقطة دالة"
                            className={`w-full h-10 px-3 rounded-xl bg-[#F7F6F4] border text-sm focus:outline-none ${
                              errors.address
                                ? 'border-red-500'
                                : 'border-black/[0.08] focus:border-[#F44E1A]'
                            }`}
                          />
                          {errors.address && (
                            <p className="text-[11px] font-bold text-red-600 mt-1">
                              {errors.address}
                            </p>
                          )}
                        </div>
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-bold text-[#1C1C1E] mb-1">
                        ملاحظات الوزن أو التتبيلة (اختياري)
                      </label>
                      <textarea
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="مثال: وزن السمكة حدود 2 كيلو، زيادة عنبة، بدون فلفل..."
                        className="w-full p-3 rounded-xl bg-[#F7F6F4] border border-black/[0.08] text-sm focus:outline-none focus:border-[#F44E1A]"
                      />
                    </div>
                  </div>

                  {/* Summary */}
                  <div className="bg-white rounded-2xl border border-black/[0.06] p-4 space-y-2 text-sm">
                    <div className="flex items-center justify-between text-[#767470]">
                      <span>مجموع الطلب</span>
                      <strong className="text-[#1C1C1E] tabular-nums">
                        {subtotal.toLocaleString('en-US')} د.ع
                      </strong>
                    </div>
                    <div className="flex items-center justify-between text-[#767470]">
                      <span>سعر التوصيل</span>
                      <strong className="text-[#1C1C1E] tabular-nums">
                        {deliveryFee > 0
                          ? `${deliveryFee.toLocaleString('en-US')} د.ع`
                          : 'مجاني (0 د.ع)'}
                      </strong>
                    </div>
                    <div className="flex items-center justify-between pt-2.5 border-t border-dashed border-black/10 text-base font-black">
                      <span className="text-[#1C1C1E]">الإجمالي النهائي</span>
                      <span className="text-[#F44E1A] tabular-nums">
                        {grandTotal.toLocaleString('en-US')} د.ع
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Footer WhatsApp Action */}
            {resolvedItems.length > 0 && (
              <div className="p-4 bg-white border-t border-black/[0.06]">
                <button
                  type="button"
                  onClick={handleSubmitWhatsApp}
                  className="w-full h-12 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>إتمام الطلب عبر واتساب</span>
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
