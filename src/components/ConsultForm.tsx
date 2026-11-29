'use client';
import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { spaceTypes, cities, waLink } from '@/data/siteConfig';
import { cleanInput, openWhatsApp } from '@/lib/safe';
import { track } from '@/lib/track';

const field = 'w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-base text-white placeholder:text-white/40 focus:border-brass';

export default function ConsultForm() {
  const [f, setF] = useState({ name: '', phone: '', area: cities[0], service: '', details: '' });
  const [err, setErr] = useState('');
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const send = () => {
    const name = cleanInput(f.name, 80);
    const phone = cleanInput(f.phone, 20);
    const digits = phone.replace(/\D/g, '');
    const details = cleanInput(f.details, 500);
    if (!name || digits.length < 9 || digits.length > 15) {
      setErr('اكتب اسمك ورقم جوال صحيح (9 إلى 15 رقماً) ليتواصل معك فريقنا.');
      return;
    }
    setErr('');
    const msg = [
      'السلام عليكم، أرغب بطلب استشارة مجانية.',
      `الاسم: ${name}`,
      `الجوال: ${phone}`,
      `المدينة: ${f.area}`,
      f.service && `نوع المساحة: ${f.service}`,
      details && `التفاصيل: ${details}`,
    ]
      .filter(Boolean)
      .join('\n');
    track('lead', { form: 'consult' });
    openWhatsApp(waLink(msg));
  };
  return (
    <section id="consult" className="px-3 pb-3">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-pine px-5 py-14 text-white sm:px-6 sm:py-20 md:px-14">
        <div className="relative grid gap-10 lg:grid-cols-2 lg:gap-12">
          <div data-r>
            <h2 className="font-display text-[1.8rem] font-bold leading-snug sm:text-4xl md:text-5xl">مساحتك تستحق الأفضل.. دعنا نبدأ التصميم اليوم!</h2>
            <p className="mt-4 max-w-md text-white/70">احجز موعدك الآن لرفع المقاسات مجاناً واحصل على استشارة فنية مخصصة لمنزلك في الأحساء والمنطقة الشرقية.</p>
          </div>
          <div data-r className="grid gap-4" style={{ '--d': '120ms' } as React.CSSProperties}>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm text-white/80">
                الاسم
                <input className={field} maxLength={80} value={f.name} onChange={set('name')} autoComplete="name" />
              </label>
              <label className="grid gap-1.5 text-sm text-white/80">
                رقم الجوال
                <input className={field} maxLength={20} dir="ltr" inputMode="tel" value={f.phone} onChange={set('phone')} autoComplete="tel" />
              </label>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm text-white/80">
                المدينة
                <select className={`${field} [&>option]:text-ink`} value={f.area} onChange={set('area')}>
                  {cities.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-1.5 text-sm text-white/80">
                نوع المساحة
                <select className={`${field} [&>option]:text-ink`} value={f.service} onChange={set('service')}>
                  <option value="">اختر نوع المساحة</option>
                  {spaceTypes.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
            </div>
            <label className="grid gap-1.5 text-sm text-white/80">
              تفاصيل إضافية
              <textarea className={field} maxLength={500} rows={3} value={f.details} onChange={set('details')} />
            </label>
            {err && (
              <p role="alert" className="text-sm text-brass2">
                {err}
              </p>
            )}
            <button onClick={send} className="inline-flex items-center justify-center gap-2 rounded-full bg-brass px-7 py-4 font-medium text-pine transition hover:-translate-y-0.5 hover:bg-brass2">
              <MessageCircle size={18} />
              أرسل الطلب عبر واتساب
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
