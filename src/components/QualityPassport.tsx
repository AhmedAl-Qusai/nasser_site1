import { Check } from 'lucide-react';
import { quality } from '@/data/quality';
import ServiceIcon from './ServiceIcon';

export default function QualityPassport({ page = false }: { page?: boolean }) {
  return (
    <section id="quality" className={`bg-sand ${page ? 'py-14 md:py-24' : 'py-14 sm:py-20 md:py-28'}`}>
      <div className="mx-auto max-w-6xl px-5">
        {!page && (
          <div data-r className="max-w-2xl">
            <h2 className="font-display text-[1.85rem] font-bold leading-snug sm:text-4xl md:text-5xl">جواز جودة بنيان</h2>
            <p className="mt-3 text-muted">شفافية كاملة في المواصفات وسماكات الأخشاب وأنظمة الحركة والضمان المكتوب، لأن الثقة تبدأ من التفاصيل.</p>
          </div>
        )}
        <div className={`${page ? '' : 'mt-10'} grid gap-5 sm:grid-cols-2 lg:grid-cols-3`}>
          {quality.map((q, i) => (
            <article key={q.title} data-r className="relative flex flex-col rounded-[1.75rem] border border-line bg-bg p-6 sm:p-7" style={{ '--d': `${i * 75}ms` } as React.CSSProperties}>
              <span className="absolute end-5 top-4 font-display text-3xl text-ink/10">{(i + 1).toLocaleString('ar-SA')}</span>
              <div className="flex items-center gap-3">
                <ServiceIcon name={q.icon} size={32} />
                <span className="rounded-full border border-line bg-sand px-3 py-0.5 text-xs font-medium text-gold">{q.badge}</span>
              </div>
              <h3 className="mt-4 text-lg font-semibold">{q.title}</h3>
              <p className="mt-1.5 text-[14.5px] leading-7 text-muted">{q.text}</p>
              <ul className="mt-4 space-y-1.5 border-t border-line pt-3 text-[13.5px] text-ink/85">
                {q.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <Check size={15} className="mt-1 shrink-0 text-sage" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
