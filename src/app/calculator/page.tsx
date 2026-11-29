import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import CostCalculator from '@/components/CostCalculator';
import FaqSection from '@/components/FaqSection';
export const metadata: Metadata = {
  title: 'حاسبة تكلفة الخزائن والخشبيات | بنيان BONYAN الأحساء والشرقية',
  description: 'احسب تكلفة الخزائن والخشبيات بالمتر المربع فورياً في الأحساء والدمام والخبر والجبيل، واطلب تسعير بقية الأقسام حسب التصميم والمساحة والاتفاق.',
  alternates: { canonical: '/calculator/' },
};
export default function Page() {
  return (
    <>
      <PageHero
        title="حاسبة التكلفة"
        text="احسب تكلفة الخزائن والخشبيات فورياً بالمتر، أو اطلب تسعير بقية الأقسام حسب التصميم والمساحة والاتفاق."
        crumbs={[{ label: 'حاسبة التكلفة' }]}
      />
      <div className="px-4 py-12 sm:px-5 md:py-20">
        <CostCalculator sticky />
      </div>
      <FaqSection />
    </>
  );
}
