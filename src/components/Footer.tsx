'use client';
import { Phone, MapPin, Instagram } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import FinishStrip from './FinishStrip';
import { site, navAll, waLink } from '@/data/siteConfig';

const norm = (s: string) => (s === '/' ? '/' : s.replace(/\/+$/, ''));

export default function Footer() {
  const path = usePathname();
  if (path.startsWith('/studio')) return null;

  const onNavClick = (href: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (norm(path) === norm(href)) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative mt-0 overflow-hidden bg-pine text-white">
      <FinishStrip className="h-1.5" />
      <div className="relative z-10 mx-auto grid max-w-6xl gap-10 px-5 pb-10 pt-16 md:grid-cols-4">
        <div>
          <img src="/images/logo2.png" alt="شعار بنيان" width={80} height={80} className="h-20 w-20 object-contain" loading="lazy" />
          <p className="mt-3 text-sm text-white/65">
            <b className="text-white">بنيان (BONYAN)</b> — وجهتك المتكاملة لتصميم وتصنيع الخزائن، غرف النوم، الأثاث المخصص، والتكسيات والترميم بدقة المليمتر في الأحساء والمنطقة الشرقية.
          </p>
        </div>
        <div>
          <h3 className="font-display text-lg text-brass">ساعات العمل</h3>
          <ul className="mt-3 space-y-1.5 text-sm text-white/70">
            {site.hours.map((h) => (
              <li key={h.days}>
                {h.days}: {h.time}
              </li>
            ))}
            <li>واتساب على مدار الساعة</li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg text-brass">روابط سريعة</h3>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-white/75 md:grid-cols-1">
            {navAll.map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={onNavClick(n.href)} className="inline-block py-1 transition hover:text-brass">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg text-brass">تواصل معنا</h3>
          <ul className="mt-3 space-y-2 text-sm text-white/75">
            <li className="flex items-center gap-2">
              <Phone size={14} />
              <a href={`tel:${site.phone}`} dir="ltr" className="inline-block py-0.5 hover:text-brass">
                {site.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={14} />
              <span>الأحساء · الدمام · الخبر · الجبيل · القطيف</span>
            </li>
            <li className="flex items-center gap-2">
              <Instagram size={14} />
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="inline-block py-0.5 hover:text-brass">
                انستقرام
              </a>
            </li>
            <li className="flex items-center gap-2">
              <a href={site.tiktok} target="_blank" rel="noopener noreferrer" className="inline-block py-0.5 hover:text-brass">
                تيك توك
              </a>
              <span aria-hidden>·</span>
              <a href={waLink('السلام عليكم، أرغب بالاستفسار')} target="_blank" rel="noopener noreferrer" className="inline-block py-0.5 hover:text-brass">
                واتساب
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p aria-hidden className="pointer-events-none relative z-0 select-none whitespace-nowrap text-center font-display text-[22vw] leading-[.8] text-white/[.06]">
        BONYAN
      </p>
      <div className="relative z-10 border-t border-white/10 pb-28 pt-5 text-center text-xs text-white/50 md:pb-14">
        جميع الحقوق محفوظة © 2026 بنيان (BONYAN) · designed by Ahmed Al-qusai
      </div>
    </footer>
  );
}
