'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import type { Article } from '@/data/articles';
import SingleRowTabs from './SingleRowTabs';

const catTabs = [
  { k: 'all', l: 'جميع المقالات', shortLabel: 'الكل' },
  { k: 'closets', l: 'الخزائن والمداخل والغسيل', shortLabel: 'الخزائن' },
  { k: 'bedrooms', l: 'غرف النوم والترميم', shortLabel: 'غرف النوم' },
  { k: 'walk-in-closets', l: 'غرف الملابس', shortLabel: 'غرف الملابس' },
  { k: 'furniture', l: 'التلفزيون والمطابخ والأثاث', shortLabel: 'الأثاث' },
];

export default function BlogClient({ articles }: { articles: Article[] }) {
  const [cat, setCat] = useState('all');
  const [q, setQ] = useState('');
  const needle = q.trim();

  const countFor = (k: string) => (k === 'all' ? articles.length : articles.filter((a) => a.cat === k).length);

  const filtered = articles.filter((a) => {
    if (cat !== 'all' && a.cat !== cat) return false;
    if (needle && !a.title.includes(needle) && !a.desc.includes(needle)) return false;
    return true;
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-5 md:py-14">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0 flex-1">
          <SingleRowTabs
            items={catTabs.map((t) => ({ k: t.k, l: t.l, shortLabel: t.shortLabel, count: countFor(t.k) }))}
            value={cat}
            onChange={setCat}
            ariaLabel="تصنيف المقالات"
            mobileVisible={3}
            desktopVisible={5}
          />
        </div>
        <div className="relative w-full md:w-64 md:shrink-0">
          <Search size={16} className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            maxLength={80}
            placeholder="ابحث في الأدلة والمقالات…"
            aria-label="ابحث في المدونة"
            className="h-11 w-full rounded-full border border-line bg-surface pe-4 ps-10 text-base outline-none transition focus:border-gold sm:text-sm"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="mt-10 text-muted">لا توجد مقالات مطابقة للبحث الحالي.</p>
      ) : (
        <div className="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((a) => (
            <article key={a.slug} className="flex flex-col overflow-hidden rounded-3xl border border-line bg-surface p-3 transition hover:border-gold/70 hover:shadow-lg">
              <Link href={`/blog/${a.slug}/`} className="group block flex-1">
                <div className="aspect-[3/2] overflow-hidden rounded-2xl bg-sand">
                  <img
                    src={a.image}
                    alt={a.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h2 className="mt-4 px-1 text-lg font-bold leading-snug group-hover:text-gold">{a.title}</h2>
                <p className="mt-2 line-clamp-3 px-1 text-[15px] text-muted">{a.desc}</p>
              </Link>
              <div className="mt-4 flex flex-wrap gap-2 px-1 pb-1 text-xs">
                <Link href={`/blog/${a.slug}/`} className="font-medium text-gold underline underline-offset-4">
                  اقرأ الدليل
                </Link>
                {a.serviceId && (
                  <Link href={`/studio/?mode=${a.serviceId}`} className="text-muted hover:text-gold">
                    · استوديو 3D
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
