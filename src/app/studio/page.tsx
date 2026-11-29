import type { Metadata } from 'next';
import StudioClient from '@/components/studio/StudioClient';
export const metadata: Metadata = {
  title: 'استوديو التصميم ثلاثي الأبعاد (14 قسماً تفاعلياً) | بنيان BONYAN',
  description: 'تجوّل داخل 14 تصميماً ثلاثي الأبعاد للخزائن وغرف النوم وغرف الملابس والمطابخ والتكسيات والأثاث المخصص وبدّل الخامات والألوان والإضاءة قبل التصنيع.',
  alternates: { canonical: '/studio/' },
};
export default function Page() {
  return <StudioClient />;
}
