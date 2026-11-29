import Link from 'next/link';
import FinishStrip from './FinishStrip';

export default function PageHero({ title, text, crumbs }: { title: string; text?: string; crumbs: { label: string; href?: string }[] }) {
  return (
    <section className="relative overflow-hidden rounded-b-[1.75rem] bg-pine text-white sm:rounded-b-[2rem]">
      <div className="px-4 pb-9 pt-28 sm:px-5 sm:pb-12 sm:pt-36 md:pb-16 md:pt-44">
        <div className="mx-auto max-w-6xl">
          <nav aria-label="مسار التنقل" className="fadeup mb-3 flex flex-wrap gap-2 text-xs text-white/60 sm:mb-4 sm:text-sm">
            <Link href="/" className="hover:text-white">
              الرئيسية
            </Link>
            {crumbs.map((c) => (
              <span key={c.label} className="flex gap-2">
                <span aria-hidden>/</span>
                {c.href ? (
                  <Link href={c.href} className="hover:text-white">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-white">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
          <h1 className="fadeup font-display text-[1.75rem] font-bold leading-snug sm:text-5xl md:text-6xl" style={{ animationDelay: '.1s' }}>
            {title}
          </h1>
          {text && (
            <p className="fadeup mt-2.5 max-w-xl text-sm leading-7 text-white/75 sm:mt-3 sm:text-lg" style={{ animationDelay: '.25s' }}>
              {text}
            </p>
          )}
        </div>
      </div>
      <FinishStrip className="h-1.5" />
    </section>
  );
}
