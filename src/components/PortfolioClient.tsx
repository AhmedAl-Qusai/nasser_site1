'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Footprints } from 'lucide-react';
import type { FurnitureSubcategory, Work, WorkCategory } from '@/data/works';
import SingleRowTabs from './SingleRowTabs';
import WorkGallery from './WorkGallery';

type TabKey = 'all' | WorkCategory;
type SubTabKey = 'all' | FurnitureSubcategory;

const baseTabs: { k: TabKey; l: string; shortLabel: string; studio?: string }[] = [
  { k: 'all', l: 'الكل', shortLabel: 'الكل' },
  { k: 'closets', l: 'حلول الخزائن', shortLabel: 'الخزائن', studio: 'closets' },
  { k: 'bedrooms', l: 'غرف النوم', shortLabel: 'غرف النوم', studio: 'bedroom' },
  { k: 'walkin', l: 'غرف الملابس', shortLabel: 'غرف الملابس', studio: 'walkin' },
  { k: 'tv', l: 'وحدات التلفزيون', shortLabel: 'التلفزيون', studio: 'tv' },
  { k: 'display', l: 'وحدات العرض والمكتبات', shortLabel: 'المكتبات', studio: 'display' },
  { k: 'coffee', l: 'ركن القهوة', shortLabel: 'ركن القهوة', studio: 'coffee' },
  { k: 'entry', l: 'خزائن المداخل', shortLabel: 'المداخل', studio: 'entry' },
  { k: 'laundry', l: 'وحدات وخزائن الغسيل', shortLabel: 'الغسيل', studio: 'laundry' },
  { k: 'cladding', l: 'التكسيات الخشبية', shortLabel: 'التكسيات', studio: 'cladding' },
  { k: 'furniture', l: 'الأثاث المخصص', shortLabel: 'الأثاث', studio: 'furniture' },
  { k: 'renovation', l: 'الترميم والتطوير', shortLabel: 'الترميم', studio: 'renovation' },
  { k: 'kitchens', l: 'حلول المطابخ', shortLabel: 'المطابخ', studio: 'kitchens' },
  { k: 'commercial', l: 'القطاع التجاري', shortLabel: 'التجاري', studio: 'commercial' },
  { k: 'pocket', l: 'أبواب السحب المخفي', shortLabel: 'السحب المخفي', studio: 'pocket' },
];

const furnitureSubTabs: { k: SubTabKey; l: string; shortLabel: string }[] = [
  { k: 'all', l: 'الكل', shortLabel: 'الكل' },
  { k: 'tables', l: 'قسم الطاولات', shortLabel: 'الطاولات' },
  { k: 'curtains', l: 'قسم الستائر', shortLabel: 'الستائر' },
  { k: 'sofas', l: 'قسم الكنب', shortLabel: 'الكنب' },
];

export default function PortfolioClient({ works }: { works: Work[] }) {
  const [tab, setTab] = useState<TabKey>('all');
  const [sub, setSub] = useState<SubTabKey>('all');

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const cat = p.get('cat') as TabKey | null;
    const s = p.get('sub') as SubTabKey | null;
    if (cat && baseTabs.some((t) => t.k === cat)) setTab(cat);
    if (s && furnitureSubTabs.some((t) => t.k === s)) setSub(s);
  }, []);

  const tabs = baseTabs.filter((t) => t.k === 'all' || works.some((w) => w.category === t.k));

  const list = works.filter((w) => {
    if (tab !== 'all' && w.category !== tab) return false;
    if (tab === 'furniture' && sub !== 'all' && w.subcategory !== sub) return false;
    return true;
  });

  const furnitureTables = list.filter((w) => w.category === 'furniture' && w.subcategory === 'tables');
  const furnitureCurtains = list.filter((w) => w.category === 'furniture' && w.subcategory === 'curtains');
  const furnitureSofas = list.filter((w) => w.category === 'furniture' && w.subcategory === 'sofas');

  const countFor = (k: TabKey) => (k === 'all' ? works.length : works.filter((w) => w.category === k).length);
  const subCountFor = (k: SubTabKey) => {
    const allFurn = works.filter((w) => w.category === 'furniture');
    if (k === 'all') return allFurn.length;
    return allFurn.filter((w) => w.subcategory === k).length;
  };

  const activeTab = baseTabs.find((t) => t.k === tab);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-5 md:py-14">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 flex-1">
          <SingleRowTabs
            items={tabs.map((t) => ({ k: t.k, l: t.l, shortLabel: t.shortLabel, count: countFor(t.k) }))}
            value={tab}
            onChange={(k) => {
              const next = k as TabKey;
              setTab(next);
              if (next !== 'furniture') setSub('all');
            }}
            ariaLabel="تصفية أقسام الأعمال"
            mobileVisible={3}
            desktopVisible={5}
          />
        </div>

        {activeTab?.studio && (
          <Link
            href={`/studio/?mode=${activeTab.studio}`}
            className="inline-flex h-10 w-fit shrink-0 items-center gap-1.5 rounded-full bg-brass px-4 text-xs font-medium text-pine transition hover:bg-brass2 sm:text-sm"
          >
            <Footprints size={15} />
            <span>جرّب {activeTab.shortLabel} في 3D</span>
          </Link>
        )}
      </div>

      {tab === 'furniture' && (
        <div className="mt-3">
          <SingleRowTabs
            items={furnitureSubTabs.map((st) => ({ k: st.k, l: st.l, shortLabel: st.shortLabel, count: subCountFor(st.k) }))}
            value={sub}
            onChange={(k) => setSub(k as SubTabKey)}
            ariaLabel="أقسام الأثاث المخصص"
            mobileVisible={4}
            desktopVisible={4}
            tone="secondary"
          />
        </div>
      )}

      {list.length === 0 && <p className="mt-10 text-muted">تُضاف أعمال هذا القسم قريبًا. تواصل معنا لنرسل لك نماذج مباشرة.</p>}

      {tab === 'furniture' && sub === 'all' ? (
        <div className="mt-8 space-y-12">
          {furnitureTables.length > 0 && (
            <section>
              <h2 className="mb-4 font-display text-2xl font-bold">قسم الطاولات ({furnitureTables.length})</h2>
              <WorkGallery works={furnitureTables} />
            </section>
          )}
          {furnitureCurtains.length > 0 && (
            <section>
              <h2 className="mb-4 font-display text-2xl font-bold">قسم الستائر ({furnitureCurtains.length})</h2>
              <WorkGallery works={furnitureCurtains} />
            </section>
          )}
          {furnitureSofas.length > 0 && (
            <section>
              <h2 className="mb-4 font-display text-2xl font-bold">قسم الكنب ({furnitureSofas.length})</h2>
              <WorkGallery works={furnitureSofas} />
            </section>
          )}
        </div>
      ) : (
        <div className="mt-8">
          <WorkGallery works={list} />
        </div>
      )}
    </div>
  );
}
