'use client';
import { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { bundles, type Bundle } from '@/data/bundles';
import { cities, waLink } from '@/data/siteConfig';
import { cleanInput, openWhatsApp } from '@/lib/safe';
import { track } from '@/lib/track';

const field = 'w-full rounded-2xl border border-line bg-bg px-4 py-3 text-base focus:border-gold';

export default function Bundles() {
  const [sel, setSel] = useState<Bundle | null>(null);
  const [city, setCity] = useState(cities[0]);
  const [phone, setPhone] = useState('');
  const [err, setErr] = useState('');

  useEffect(() => {
    if (!sel) return;
    const f = (e: KeyboardEvent) => e.key === 'Escape' && setSel(null);
    addEventListener('keydown', f);
    document.body.style.overflow = 'hidden';
    return () => {
      removeEventListener('keydown', f);
      document.body.style.overflow = '';
    };
  }, [sel]);

  const send = () => {
    const cleanPhone = cleanInput(phone, 20);
    const digits = cleanPhone.replace(/\D/g, '');
    if (digits.length < 9 || digits.length > 15) return setErr('اكتب رقم جوال صحيح (9 إلى 15 رقماً).');
    setErr('');
    track('bundle', { bundle: sel?.title });
    openWhatsApp(waLink(`السلام عليكم، أرغب بالاستفادة من ${sel?.title} (${sel?.discount}).\nالمدينة: ${city}\nالجوال: ${cleanPhone}`));
    setSel(null);
  };

  return (
    <section id="bundles" className="mx-auto max-w-6xl px-5 py-14 sm:py-20 md:py-32">
      <div data-r className="max-w-2xl">
        <h2 className="font-display text-[1.85rem] font-bold leading-snug sm:text-4xl md:text-5xl">باقات التوفير لتأثيث منزلك</h2>
        <p className="mt-3 text-muted">خصومات حصرية عند تنفيذ أكثر من مساحة في عقد واحد وبهوية متناغمة في الأحساء والمنطقة الشرقية.</p>
      </div>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {bundles.map((b, i) => (
          <article
            key={b.id}
            data-r
            className="spot flex flex-col rounded-[1.75rem] border border-line bg-surface p-6 sm:p-7"
            style={{ '--d': `${i * 80}ms` } as React.CSSProperties}
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs text-muted">{b.tag}</p>
              <span className="rounded-full bg-brass px-3 py-1 text-xs font-bold text-pine">{b.discount}</span>
            </div>
            <h3 className="mt-3 font-display text-xl font-semibold leading-snug sm:text-2xl">{b.title}</h3>
            <ul className="mt-5 flex-1 space-y-2.5 text-[14.5px]">
              {b.items.map((it) => (
                <li key={it} className="flex gap-2.5">
                  <Check size={18} className="mt-0.5 shrink-0 text-sage" />
                  <span>{it}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => setSel(b)}
              className="mt-7 w-full rounded-full bg-pine px-5 py-3.5 text-sm font-medium text-white transition hover:bg-pine2 dark:bg-brass dark:text-pine"
            >
              اطلب عرض سعر للباقة
            </button>
          </article>
        ))}
      </div>
      {sel && (
        <div role="dialog" aria-modal="true" aria-label={sel.title} className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4 backdrop-blur-sm" onClick={() => setSel(null)}>
          <div className="fadeup w-full max-w-md rounded-[2rem] bg-surface p-6 shadow-2xl sm:p-7" style={{ animationDuration: '.4s' }} onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-block rounded-full bg-brass px-3 py-0.5 text-xs font-bold text-pine">{sel.discount}</span>
                <h3 className="mt-2 font-display text-2xl font-semibold">{sel.title}</h3>
              </div>
              <button aria-label="إغلاق" onClick={() => setSel(null)} className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line">
                <X size={16} />
              </button>
            </div>
            <div className="mt-6 grid gap-4">
              <label className="grid gap-1.5 text-sm">
                المدينة
                <select autoFocus className={field} value={city} onChange={(e) => setCity(e.target.value)}>
                  {cities.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-1.5 text-sm">
                رقم الجوال
                <input className={field} maxLength={20} dir="ltr" inputMode="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
              </label>
              {err && (
                <p role="alert" className="text-sm text-red-600 dark:text-red-400">
                  {err}
                </p>
              )}
              <button onClick={send} className="rounded-full bg-brass px-6 py-3.5 font-medium text-pine transition hover:bg-brass2">
                أرسل الطلب عبر واتساب
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
