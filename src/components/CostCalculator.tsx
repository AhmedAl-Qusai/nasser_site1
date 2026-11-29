'use client';
import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Info, MessageCircle } from 'lucide-react';
import pricing from '@/data/pricing.json';
import { cities, spaceTypes, waLink } from '@/data/siteConfig';
import { cleanInput, openWhatsApp } from '@/lib/safe';
import { track } from '@/lib/track';

const fmt = (n: number) => n.toLocaleString('ar-SA');
const field = 'w-full rounded-2xl border border-line bg-bg px-4 py-3.5 text-base focus:border-gold';
type Step = 'design' | 'size' | 'material' | 'result';
const labels: Record<Step, string> = { design: 'النوع', size: 'المقاسات', material: 'الخامة', result: 'النتيجة' };

const otherSections = spaceTypes.filter((s) => s !== 'حلول الخزائن');

export default function CostCalculator({ sticky = false }: { sticky?: boolean }) {
  const [mode, setMode] = useState<'woodwork' | 'custom'>('woodwork');

  const enabled = pricing.services.filter((s) => s.designs);
  const svc = enabled[0];
  const steps: Step[] = ['design', 'size', 'material', 'result'];
  const [i, setI] = useState(0);
  const [designId, setDesignId] = useState('');
  const [matId, setMatId] = useState('');
  const [w, setW] = useState('');
  const [h, setH] = useState('2.6');
  const [city, setCity] = useState(cities[0]);
  const [phone, setPhone] = useState('');
  const [err, setErr] = useState('');

  const [customSection, setCustomSection] = useState(otherSections[0]);
  const [customNotes, setCustomNotes] = useState('');

  const step = steps[i];
  const L = pricing.limits;
  const design = svc?.designs?.find((d) => d.id === designId);
  const mat = pricing.materials.find((m) => m.id === matId);
  const per = svc?.unit === 'm' ? 'm' : 'm2';
  const W = parseFloat(w.replace(',', '.'));
  const H = parseFloat(h.replace(',', '.'));
  const validSize = Number.isFinite(W) && W >= L.minW && W <= L.maxW && (per === 'm' || (Number.isFinite(H) && H >= L.minH && H <= L.maxH));
  const rate = design && mat ? (design.prices as Record<string, number>)[mat.id] : 0;
  const qty = validSize ? (per === 'm' ? W : W * H) : 0;
  const price = Math.round((qty * rate) / pricing.round) * pricing.round;
  const withVat = Math.round((price * (1 + pricing.vat)) / pricing.round) * pricing.round;

  const go = (d: 1 | -1) => {
    if (d === 1) {
      if (step === 'design' && !design) return setErr('اختر نوع التصميم أولًا.');
      if (step === 'size') {
        if (!(Number.isFinite(W) && W >= L.minW && W <= L.maxW)) return setErr(`العرض يجب أن يكون بين ${L.minW} و${L.maxW} متر.`);
        if (per === 'm2' && !(Number.isFinite(H) && H >= L.minH && H <= L.maxH)) return setErr(`الارتفاع يجب أن يكون بين ${L.minH} و${L.maxH} متر.`);
      }
      if (step === 'material' && !mat) return setErr('اختر الخامة أولًا.');
    }
    setErr('');
    setI(i + d);
  };

  const sendWoodwork = () => {
    const cleanPhone = cleanInput(phone, 20);
    if (cleanPhone) {
      const digits = cleanPhone.replace(/\D/g, '');
      if (digits.length < 9 || digits.length > 15) return setErr('اكتب رقم جوال صحيح أو اترك الحقل فارغًا.');
    }
    setErr('');
    track('calculator', { service: svc?.label, design: design?.label });
    const msg = [
      'السلام عليكم، حسبت التكلفة التقريبية للخزائن والخشبيات في موقع بنيان وأرغب بحجز رفع مقاسات مجاني:',
      `الخدمة: ${svc?.label} - ${design?.label}`,
      `الخامة: ${mat?.label}`,
      `المقاس التقريبي: ${W} × ${H} متر`,
      `التكلفة التقديرية: ${fmt(price)} ${pricing.currency} (غير شامل القيمة المضافة)`,
      `المدينة: ${city}`,
      cleanPhone && `الجوال: ${cleanPhone}`,
    ]
      .filter(Boolean)
      .join('\n');
    openWhatsApp(waLink(msg));
  };

  const sendCustomQuote = () => {
    const cleanPhone = cleanInput(phone, 20);
    if (cleanPhone) {
      const digits = cleanPhone.replace(/\D/g, '');
      if (digits.length < 9 || digits.length > 15) return setErr('اكتب رقم جوال صحيح أو اترك الحقل فارغًا.');
    }
    setErr('');
    const notes = cleanInput(customNotes, 200);
    track('calculator', { section: customSection, mode: 'custom' });
    const msg = [
      'السلام عليكم، أرغب بالاستفسار وطلب تسعير مخصص حسب التصميم والمساحة:',
      `القسم المطلوب: ${customSection}`,
      `المدينة: ${city}`,
      cleanPhone && `الجوال: ${cleanPhone}`,
      notes && `ملاحظات أو مقاسات مبدئية: ${notes}`,
    ]
      .filter(Boolean)
      .join('\n');
    openWhatsApp(waLink(msg));
  };

  const opt = (on: boolean) =>
    `flex w-full flex-col items-start gap-1 rounded-[20px] border p-4 text-start transition active:scale-[.98] ${
      on ? 'border-2 border-copper bg-surface dark:border-brass' : 'border-line bg-surface hover:border-ink/40'
    }`;
  const nb = 'inline-flex h-[52px] items-center justify-center gap-2 rounded-full px-6 font-medium transition';

  return (
    <div className="mx-auto w-full max-w-3xl rounded-[28px] border border-line bg-surface p-5 sm:p-8 md:p-10">
      <div className="mb-6 grid grid-cols-1 gap-2 rounded-2xl bg-sand p-1.5 sm:grid-cols-2" role="tablist" aria-label="نوع التسعير">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'woodwork'}
          onClick={() => {
            setErr('');
            setMode('woodwork');
          }}
          className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
            mode === 'woodwork' ? 'bg-pine text-white shadow-sm dark:bg-brass dark:text-pine' : 'text-ink/80 hover:text-ink'
          }`}
        >
          الخزائن والخشبيات (تسعير فوري)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'custom'}
          onClick={() => {
            setErr('');
            setMode('custom');
          }}
          className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
            mode === 'custom' ? 'bg-pine text-white shadow-sm dark:bg-brass dark:text-pine' : 'text-ink/80 hover:text-ink'
          }`}
        >
          بقية الأقسام (حسب التصميم والاتفاق)
        </button>
      </div>

      {mode === 'woodwork' ? (
        <>
          <div className="flex gap-1.5" role="progressbar" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={i + 1} aria-label="تقدم الحاسبة">
            {steps.map((s, k) => (
              <i key={s} className={`h-1.5 flex-1 rounded-full transition-colors ${k <= i ? 'bg-copper dark:bg-brass' : 'bg-line'}`} />
            ))}
          </div>
          <p className="mt-2 text-[13px] text-muted">
            الخطوة {(i + 1).toLocaleString('ar-SA')} من {steps.length.toLocaleString('ar-SA')} · {labels[step]} (خاص بالخزائن والخشبيات)
          </p>
          <div key={step} className="fadeup mt-4" style={{ animationDuration: '.45s' }}>
            {step === 'design' && svc && (
              <>
                <h3 className="font-display text-2xl font-bold">اختر نوع {svc.label}</h3>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {svc.designs!.map((d) => (
                    <button key={d.id} aria-pressed={designId === d.id} onClick={() => { setDesignId(d.id); setErr(''); }} className={opt(designId === d.id)}>
                      <span className="font-semibold">{d.label}</span>
                      <span className="text-xs text-muted">{d.hint}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
            {step === 'size' && (
              <>
                <h3 className="font-display text-2xl font-bold">ما المقاسات التقريبية؟</h3>
                <p className="mt-1 text-sm text-muted">تقدير مبدئي، والمقاس النهائي نرفعه عندك مجاناً.</p>
                <div className={`mt-5 grid gap-4 ${per === 'm2' ? 'sm:grid-cols-2' : ''}`}>
                  <label className="grid gap-1.5 text-sm">
                    {per === 'm' ? 'الطول (بالمتر)' : 'العرض (بالمتر)'}
                    <input className={field} maxLength={8} inputMode="decimal" dir="ltr" placeholder="مثال: 3" value={w} onChange={(e) => setW(e.target.value)} />
                  </label>
                  {per === 'm2' && (
                    <label className="grid gap-1.5 text-sm">
                      الارتفاع (بالمتر)
                      <input className={field} maxLength={8} inputMode="decimal" dir="ltr" placeholder="2.6" value={h} onChange={(e) => setH(e.target.value)} />
                    </label>
                  )}
                </div>
              </>
            )}
            {step === 'material' && design && (
              <>
                <h3 className="font-display text-2xl font-bold">اختر الخامة</h3>
                <div className="mt-5 grid gap-3">
                  {pricing.materials.map((m) => (
                    <button key={m.id} aria-pressed={matId === m.id} onClick={() => { setMatId(m.id); setErr(''); }} className={opt(matId === m.id)}>
                      <span className="flex w-full items-center justify-between gap-3">
                        <span className="font-semibold">{m.label}</span>
                        <span className="shrink-0 text-xs text-sage">
                          {m.hint}
                          {matId === m.id ? ' ✓' : ''}
                        </span>
                      </span>
                      <span className="text-sm text-muted">
                        {fmt((design.prices as Record<string, number>)[m.id])} ريال لكل {per === 'm' ? 'متر' : 'متر مربع'}
                      </span>
                    </button>
                  ))}
                </div>
              </>
            )}
            {step === 'result' && svc && design && mat && (
              <>
                <p className="text-muted">التكلفة التقديرية لمشروعك حوالي</p>
                <p className="mt-1 font-display text-5xl font-bold">{fmt(price)}</p>
                <p className="mt-1 text-lg">{pricing.currency}</p>
                <p className="mt-2 text-sm text-muted">
                  غير شامل القيمة المضافة. مع القيمة المضافة ({Math.round(pricing.vat * 100).toLocaleString('ar-SA')}٪) ≈ {fmt(withVat)} ريال.
                </p>
                <ul className="mt-5 flex flex-wrap gap-2 text-sm">
                  {[`${svc.label} - ${design.label}`, mat.label, `${W} × ${H} م`].map((c) => (
                    <li key={c} className="rounded-full border border-line px-3 py-1">
                      {c}
                    </li>
                  ))}
                </ul>
                <ul className="mt-5 space-y-2 rounded-2xl bg-sand p-4 text-sm">
                  {pricing.includes.map((x) => (
                    <li key={x} className="flex gap-2">
                      <Check size={16} className="mt-1 shrink-0 text-sage" />
                      {x}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-muted">هذا تقدير مبدئي خاص بالخزائن والخشبيات فقط، ويُحدَّد السعر النهائي بعد رفع المقاسات واعتماد التصميم.</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <label className="grid gap-1.5 text-sm">
                    المدينة
                    <select className={field} value={city} onChange={(e) => setCity(e.target.value)}>
                      {cities.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </label>
                  <label className="grid gap-1.5 text-sm">
                    رقم الجوال (اختياري)
                    <input className={field} maxLength={20} dir="ltr" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" />
                  </label>
                </div>
              </>
            )}
          </div>
          {err && (
            <p role="alert" className="mt-4 text-sm text-red-700 dark:text-red-400">
              {err}
            </p>
          )}
          <div className={`flex gap-3 ${sticky ? 'sticky bottom-0 z-10 -mx-5 mt-6 border-t border-line bg-surface/95 px-5 py-3 backdrop-blur sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:px-0 sm:backdrop-blur-none' : 'mt-7'}`}>
            {i > 0 && (
              <button onClick={() => go(-1)} className={`${nb} shrink-0 border border-ink/30 hover:border-ink`}>
                <ArrowRight size={16} />
                السابق
              </button>
            )}
            {step !== 'result' ? (
              <button onClick={() => go(1)} className={`${nb} flex-1 bg-copper text-white hover:bg-copper2 dark:bg-brass dark:text-pine`}>
                التالي
                <ArrowLeft size={16} />
              </button>
            ) : (
              <button onClick={sendWoodwork} className={`${nb} flex-1 bg-copper text-white hover:bg-copper2 dark:bg-brass dark:text-pine`}>
                اعتماد السعر المبدئي وحجز رفع مقاسات مجاني
              </button>
            )}
          </div>
        </>
      ) : (
        <div className="fadeup space-y-5" style={{ animationDuration: '.4s' }}>
          <div className="flex gap-3 rounded-2xl border border-gold/40 bg-sand p-4 text-sm leading-7">
            <Info size={20} className="mt-1 shrink-0 text-gold" />
            <p>
              التسعير الفوري بالمتر المربع مخصص للخزائن والخشبيات فقط. أما بقية الأقسام (غرف النوم، الأثاث المخصص، التكسيات، وحدات التلفزيون والعرض، ركن القهوة، المداخل، الغسيل، المطابخ، والترميم) فلا يوجد لها سعر ثابت مسبق، وتُسعَّر بدقة <b>حسب التصميم والمساحة والاتفاق</b> بعد المعاينة المجانية.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm">
              القسم المطلوب
              <select className={field} value={customSection} onChange={(e) => setCustomSection(e.target.value)}>
                {otherSections.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label className="grid gap-1.5 text-sm">
              المدينة
              <select className={field} value={city} onChange={(e) => setCity(e.target.value)}>
                {cities.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm">
              رقم الجوال (اختياري)
              <input className={field} maxLength={20} dir="ltr" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" />
            </label>
            <label className="grid gap-1.5 text-sm">
              مقاس مبدئي أو ملاحظات (اختياري)
              <input className={field} maxLength={200} placeholder="مثال: غرفة نوم 4×5 أو كنب صالة" value={customNotes} onChange={(e) => setCustomNotes(e.target.value)} />
            </label>
          </div>
          {err && (
            <p role="alert" className="text-sm text-red-700 dark:text-red-400">
              {err}
            </p>
          )}
          <button
            type="button"
            onClick={sendCustomQuote}
            className="inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-copper px-6 font-medium text-white transition hover:bg-copper2 dark:bg-brass dark:text-pine"
          >
            <MessageCircle size={18} />
            اطلب تسعيراً مخصصاً ومعاينة مجانية عبر واتساب
          </button>
        </div>
      )}
    </div>
  );
}
