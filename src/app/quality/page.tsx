import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import QualityPassport from '@/components/QualityPassport';
import CtaBand from '@/components/CtaBand';
export const metadata: Metadata = {
  title: 'جواز جودة بنيان: مواصفات الخامات والضمان | BONYAN الأحساء والشرقية',
  description: 'ألواح بسماكة 18 ملم شاملة الظهر، مفصلات وسحابات فينزا، كبس حراري 12 مرحلة من 4 جهات، إضاءة LED مخفية، وضمان مكتوب مع زيارة صيانة مجانية.',
  alternates: { canonical: '/quality/' },
};
export default function Page() {
  return (
    <>
      <PageHero title="جواز جودة بنيان" text="شفافية كاملة في المواصفات لبناء الثقة في الأحساء والمنطقة الشرقية." crumbs={[{ label: 'جواز الجودة' }]} />
      <QualityPassport page />
      <CtaBand />
    </>
  );
}
