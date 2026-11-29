import Link from 'next/link';
import { Phone } from 'lucide-react';
import { site, trust } from '@/data/siteConfig';
import FinishStrip from './FinishStrip';

const W = ({ t, i }: { t: string; i: number }) => (
  <span className="inline-block overflow-hidden align-bottom pb-1">
    <span className="rise" style={{ animationDelay: `${200 + i * 100}ms` }}>
      {t}
    </span>
  </span>
);

export default function Hero() {
  return (
    <section className="relative px-4 pb-10 pt-28 sm:px-5 sm:pt-36 md:pb-20 md:pt-44">
      <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
        <div>
          <p dir="ltr" className="fadeup text-start text-[11px] tracking-[0.24em] text-gold sm:text-xs" style={{ animationDelay: '.1s' }}>
            BESPOKE CLOSETS &amp; INTERIORS · AL-AHSA &amp; EASTERN PROVINCE
          </p>
          <h1 className="mt-3 font-display text-[2.15rem] font-bold leading-[1.3] sm:text-6xl lg:text-[4rem]">
            <W t="شكّل" i={0} /> <W t="عالمك" i={1} />
            <br />
            <W t="بدقة" i={2} /> <W t="المليمتر" i={3} />
            <span className="mt-2 block text-[.44em] font-medium leading-snug text-muted">
              <W t="مساحات" i={4} /> <W t="مصمّمة" i={5} /> <W t="لتناسب" i={6} /> <W t="أسلوب" i={7} /> <W t="حياتك" i={8} />
            </span>
          </h1>
          <p className="fadeup mt-4 max-w-lg text-[15.5px] leading-8 text-muted sm:mt-5 sm:text-lg" style={{ animationDelay: '1.1s' }}>
            في <b className="text-ink">بنيان</b>، نحوّل زوايا منزلك إلى تحف عملية تدوم لسنوات. نصمّم وننفّذ الخزائن، غرف النوم، والأثاث المخصص بالكامل في ورشنا الخاصة، لنمنحك تناغماً يجمع بين فخامة التصميم واستثمار كل سنتيمتر بذكاء في الأحساء والمنطقة الشرقية.
          </p>
          <div className="fadeup mt-6 grid gap-3 sm:mt-7 sm:flex sm:flex-wrap" style={{ animationDelay: '1.25s' }}>
            <a
              href="#consult"
              className="flex h-[50px] items-center justify-center rounded-full bg-copper px-7 text-sm font-medium text-white transition hover:bg-copper2 active:scale-[.98] sm:h-[52px] sm:px-8 sm:text-base dark:bg-brass dark:text-pine dark:hover:bg-brass2"
            >
              احجز استشارتك المجانية الآن
            </a>
            <Link
              href="/calculator/"
              className="flex h-[50px] items-center justify-center rounded-full border border-ink/30 px-7 text-sm transition hover:border-ink active:scale-[.98] sm:h-[52px] sm:px-8 sm:text-base"
            >
              احسب تكلفة الخزائن في 30 ثانية
            </Link>
          </div>
          <Link href="/studio/" className="fadeup mt-5 inline-flex items-center gap-3 text-sm text-muted hover:text-ink sm:mt-6" style={{ animationDelay: '1.4s' }}>
            <span className="flex -space-x-1.5 space-x-reverse">
              {['#C9A77A', '#5A3B26', '#F1EEE8', '#B9B1A4', '#667A63', '#383C3F'].map((c) => (
                <i key={c} className="h-6 w-6 rounded-full border-2 border-bg" style={{ background: c }} />
              ))}
            </span>
            جرّب الخامات والألوان في استوديو 3D
          </Link>
          <ul className="fadeup mt-5 flex flex-wrap gap-x-4 gap-y-1 text-[12.5px] text-muted sm:mt-6 sm:gap-x-5 sm:text-[13px]" style={{ animationDelay: '1.5s' }}>
            {trust.map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <span aria-hidden className="h-1 w-1 rounded-full bg-ink/50" />
                {t}
              </li>
            ))}
          </ul>
          <a href={`tel:${site.phone}`} dir="ltr" className="fadeup mt-3 inline-flex w-fit items-center gap-2 text-sm text-muted hover:text-ink sm:mt-4" style={{ animationDelay: '1.6s' }}>
            <Phone size={14} />
            {site.phone}
          </a>
        </div>
        <div className="relative mx-auto w-full max-w-[440px]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[26px] border border-line bg-sand shadow-xl" data-r="mask">
            <img
              src="/images/works/bedrooms/bedrooms-08.jpg"
              alt="تصميم غرفة نوم متكاملة وخزانة زجاجية مضاءة من أعمال بنيان للديكورات في الأحساء والشرقية"
              width={1200}
              height={1440}
              fetchPriority="high"
              decoding="async"
              className="kb h-full w-full object-cover"
            />
          </div>
          <span className="absolute end-3 top-3 rounded-full bg-pine px-3.5 py-1.5 text-xs text-white shadow-lg sm:px-4 sm:py-2 sm:text-[13px] dark:bg-brass dark:text-pine">
            تصميم 3D مجاناً
          </span>
          <span className="absolute bottom-3 start-3 rounded-full bg-surface/95 px-3.5 py-1.5 text-xs shadow-lg backdrop-blur sm:px-4 sm:py-2 sm:text-[13px]">
            من أعمالنا وتصاميمنا
          </span>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl overflow-hidden rounded-full md:mt-16">
        <FinishStrip className="h-1.5" />
      </div>
    </section>
  );
}
