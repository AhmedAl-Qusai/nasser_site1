import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import BlogClient from '@/components/BlogClient';
import CtaBand from '@/components/CtaBand';
import { articles } from '@/data/articles';
import { siteUrl } from '@/data/siteConfig';

export const metadata: Metadata = {
  title: 'المدونة والأدلة الشاملة: ديكورات الأحساء والشرقية | بنيان BONYAN',
  description: 'أدلة تفصيلية تغطي جميع الأقسام في الأحساء والدمام والخبر والجبيل: تفصيل الخزائن وغرف النوم، ركن القهوة، المداخل، الغسيل، التكسيات الخشبية، والأثاث المخصص.',
  alternates: { canonical: '/blog/' },
  openGraph: {
    title: 'المدونة والأدلة الهندسية | بنيان للديكورات BONYAN',
    description: 'دليل شامل لديكور الأحساء وتفصيل الخزائن وغرف النوم والمطابخ والأثاث في المنطقة الشرقية.',
    url: `${siteUrl}/blog/`,
    type: 'website',
    locale: 'ar_SA',
  },
};

export default function Page() {
  return (
    <>
      <PageHero
        title="المدونة والأدلة الهندسية"
        text="أدلة متخصصة لأقسام بنيان الأربعة عشر: المقاسات، الخامات، ونصائح الاختيار في الأحساء والمنطقة الشرقية."
        crumbs={[{ label: 'المدونة' }]}
      />
      <BlogClient articles={articles} />
      <CtaBand />
    </>
  );
}
