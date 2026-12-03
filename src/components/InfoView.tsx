import React from 'react';
import { Phone, MapPin, Clock, ShieldCheck, Instagram, Settings } from 'lucide-react';
import type { RestaurantInfo } from '../types';
import { SafeImage } from './SafeImage';

interface InfoViewProps {
  restaurant: RestaurantInfo;
}

export const InfoView: React.FC<InfoViewProps> = ({ restaurant }) => {
  const telHref = `tel:${String(restaurant.phone || '').replace(/[^\d+]/g, '')}`;
  const igRaw = String(restaurant.instagram || '').trim();
  const igUrl = /^https?:\/\//i.test(igRaw)
    ? igRaw
    : `https://www.instagram.com/${igRaw.replace(/^@/, '')}/`;
  const mapHref =
    restaurant.mapUrl ||
    `https://www.openstreetmap.org/search?query=${encodeURIComponent(restaurant.address)}`;

  return (
    <div className="max-w-3xl mx-auto py-4 space-y-4">
      <div className="relative h-48 sm:h-56 rounded-3xl overflow-hidden bg-[#EFECE8] shadow-sm">
        <SafeImage
          src={restaurant.heroImage}
          alt={restaurant.nameAr}
          eager
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent flex flex-col justify-end p-5 text-white">
          <h2 className="text-2xl font-extrabold">
            {restaurant.nameAr} · {restaurant.nameEn}
          </h2>
          <p className="text-xs sm:text-sm text-white/90 mt-1">{restaurant.tagline}</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-black/[0.06] p-5 text-sm text-[#6B6965] leading-relaxed">
        {restaurant.aboutText}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <a
          href={telHref}
          className="bg-[#F44E1A] text-white rounded-2xl p-4 flex items-center gap-3.5 shadow-sm hover:brightness-105 transition-all"
        >
          <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
            <Phone className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-extrabold">اتصال مباشر</div>
            <div className="text-xs opacity-90 tabular-nums" dir="ltr">
              {restaurant.phone}
            </div>
          </div>
        </a>

        <a
          href={igUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white border border-black/[0.06] rounded-2xl p-4 flex items-center gap-3.5 hover:border-[#F44E1A]/40 transition-colors"
        >
          <div className="w-11 h-11 rounded-xl bg-[#FCE5DA] text-[#F44E1A] flex items-center justify-center shrink-0">
            <Instagram className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-extrabold text-[#1C1C1E]">إنستغرام</div>
            <div className="text-xs text-[#767470]" dir="ltr">
              @{igRaw.replace(/^@/, '')}
            </div>
          </div>
        </a>
      </div>

      <div className="bg-white rounded-3xl border border-black/[0.06] divide-y divide-black/[0.05]">
        <a
          href={mapHref}
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 flex items-center gap-3.5 hover:bg-[#F7F6F4]/60 transition-colors"
        >
          <div className="w-10 h-10 rounded-xl bg-[#F7F6F4] text-[#F44E1A] flex items-center justify-center shrink-0">
            <MapPin className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <div className="text-xs font-bold text-[#767470]">الموقع في البصرة</div>
            <div className="text-sm font-bold text-[#1C1C1E]">{restaurant.address}</div>
          </div>
          <span className="text-sm font-extrabold text-[#F44E1A]">←</span>
        </a>

        <div className="p-4 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-[#F7F6F4] text-[#F44E1A] flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-[#767470]">ساعات العمل</div>
            <div className="text-sm font-bold text-[#1C1C1E]">{restaurant.workingHours}</div>
          </div>
        </div>

        <div className="p-4 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-[#F7F6F4] text-[#F44E1A] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-[#767470]">الضيافة والخدمة</div>
            <div className="text-sm font-bold text-[#1C1C1E]">{restaurant.deliveryInfo}</div>
          </div>
        </div>
      </div>

      <div className="flex justify-center pt-2">
        <a
          href="/admin/index.html"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#767470] hover:text-[#F44E1A] transition-colors py-2 px-3"
        >
          <Settings className="w-3.5 h-3.5" />
          <span>لوحة إدارة المنيو</span>
        </a>
      </div>
    </div>
  );
};
