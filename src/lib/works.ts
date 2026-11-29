import { works as curated, type FurnitureSubcategory, type Work, type WorkCategory } from '@/data/works';
import { workTitles } from '@/data/workTitles';
import { EXT, listDir } from './img';

type ScanSource = {
  dir: string;
  category: WorkCategory;
  label: string;
  subcategory?: FurnitureSubcategory;
  subLabel?: string;
};

const sources: ScanSource[] = [
  { dir: 'closets', category: 'closets', label: 'حلول الخزائن' },
  { dir: 'bedrooms', category: 'bedrooms', label: 'غرف النوم' },
  { dir: 'walkin', category: 'walkin', label: 'غرف الملابس' },
  { dir: 'tv', category: 'tv', label: 'وحدات التلفزيون' },
  { dir: 'display', category: 'display', label: 'وحدات العرض والمكتبات' },
  { dir: 'coffee', category: 'coffee', label: 'ركن القهوة' },
  { dir: 'entry', category: 'entry', label: 'خزائن المداخل' },
  { dir: 'laundry', category: 'laundry', label: 'وحدات وخزائن الغسيل' },
  { dir: 'cladding', category: 'cladding', label: 'التكسيات الخشبية والديكور الجداري' },
  { dir: 'furniture/tables', category: 'furniture', subcategory: 'tables', label: 'قسم الطاولات', subLabel: 'الأثاث المخصص · قسم الطاولات' },
  { dir: 'furniture/curtains', category: 'furniture', subcategory: 'curtains', label: 'قسم الستائر', subLabel: 'الأثاث المخصص · قسم الستائر' },
  { dir: 'furniture/sofas', category: 'furniture', subcategory: 'sofas', label: 'قسم الكنب', subLabel: 'الأثاث المخصص · قسم الكنب' },
  { dir: 'renovation', category: 'renovation', label: 'ترميم وتطوير' },
  { dir: 'kitchens', category: 'kitchens', label: 'حلول المطابخ' },
  { dir: 'commercial', category: 'commercial', label: 'القطاع التجاري والضيافة' },
  { dir: 'pocket', category: 'pocket', label: 'أبواب السحب المخفي' },
];

// يقرأ الصور تلقائيًا من public/images/works/<المسار>/ (صور مفردة أو أزواج -before/-after)
function scan(): Work[] {
  const out: Work[] = [];
  for (const s of sources) {
    const files = listDir(`images/works/${s.dir}`).filter((f) => EXT.includes(f.split('.').pop()?.toLowerCase() ?? ''));
    const bases = new Set(files.map((f) => f.replace(/\.[^.]+$/, '').replace(/-(before|after)$/, '')));
    [...bases].sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).forEach((b, i) => {
      const find = (suffix: string) => files.find((f) => f.replace(/\.[^.]+$/, '') === b + suffix);
      const after = find('-after') ?? find('');
      if (!after) return;
      const before = find('-before');
      const id = `${s.category}${s.subcategory ? `-${s.subcategory}` : ''}-${b}`;
      const t = workTitles[id];
      out.push({
        id,
        title: t?.title ?? `${s.label} ${i + 1}`,
        note: t?.note ?? s.subLabel ?? '',
        category: s.category,
        subcategory: s.subcategory,
        subLabel: s.subLabel,
        after: `/images/works/${s.dir}/${after}`,
        before: before ? `/images/works/${s.dir}/${before}` : undefined,
      });
    });
  }
  return out;
}

export function getWorks(): Work[] {
  return [...scan(), ...curated];
}

export function getFeatured(): (Work & { before: string })[] {
  return getWorks().filter((w): w is Work & { before: string } => !!w.before).slice(0, 5);
}

export function getHomeShowcase(): Work[] {
  const all = getWorks();
  const order: WorkCategory[] = [
    'closets',
    'bedrooms',
    'walkin',
    'tv',
    'display',
    'coffee',
    'entry',
    'laundry',
    'cladding',
    'furniture',
  ];
  const picked: Work[] = [];
  for (const cat of order) {
    const match = all.find((w) => w.category === cat);
    if (match) picked.push(match);
  }
  return picked;
}
