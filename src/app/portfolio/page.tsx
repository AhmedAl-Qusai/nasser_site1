import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import PortfolioClient from '@/components/PortfolioClient';
import CtaBand from '@/components/CtaBand';
import { getWorks } from '@/lib/works';

export const metadata: Metadata = {
  title: 'معرض الأعمال: خزائن، غرف نوم، تكسيات، ركن قهوة وأثاث مخصص | بنيان BONYAN',
  description:
    'تصفح أكثر من 240 تصميماً وعملاً في الأحساء والدمام والخبر والجبيل: حلول الخزائن، غرف النوم، غرف الملابس، وحدات التلفزيون والعرض، ركن القهوة، المداخل، الغسيل، التكسيات الخشبية، والطاولات والستائر والكنب.',
  alternates: { canonical: '/portfolio/' },
};

export default function Page() {
  return (
    <>
      <PageHero
        title="معرض الأعمال"
        text="تصفح نماذج وتصاميم بنيان في الأحساء والمنطقة الشرقية واضغط على أي صورة لعرضها بالحجم الكامل."
        crumbs={[{ label: 'معرض الأعمال' }]}
      />
      <PortfolioClient works={getWorks()} />
      <CtaBand />
    </>
  );
}
