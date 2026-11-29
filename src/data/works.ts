// معرض الأعمال: يتم تحميل الصور تلقائيًا من public/images/works/<القسم>
export type WorkCategory =
  | 'closets'
  | 'bedrooms'
  | 'walkin'
  | 'tv'
  | 'display'
  | 'coffee'
  | 'entry'
  | 'laundry'
  | 'cladding'
  | 'furniture'
  | 'renovation'
  | 'kitchens'
  | 'commercial'
  | 'pocket';

export type FurnitureSubcategory = 'tables' | 'curtains' | 'sofas';

export type Work = {
  id: string;
  title: string;
  note?: string;
  category: WorkCategory;
  subcategory?: FurnitureSubcategory;
  subLabel?: string;
  after: string;
  before?: string;
};

export const works: Work[] = [];
