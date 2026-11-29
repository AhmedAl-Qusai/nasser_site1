import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import ServicesGrid from '@/components/ServicesGrid';
import CtaBand from '@/components/CtaBand';
import { categories } from '@/data/categories';

export const metadata: Metadata = {
  title: 'خدماتنا: 14 تخصصاً تحت سقف واحد | بنيان BONYAN الأحساء والشرقية',
  description: 'خزائن، غرف نوم، غرف ملابس، وحدات تلفزيون، ركن قهوة، مداخل، وحدات غسيل، تكسيات خشبية، أثاث مخصص، مطابخ، ترميم وأبواب سحب مخفي في الأحساء والدمام والخبر والجبيل.',
  alternates: { canonical: '/services/' },
};

export default function Page() {
  return (
    <>
      <PageHero title="خدماتنا" text="أربعة عشر تخصصاً تجمعها بنيان تحت سقف واحد بهوية متناغمة وعقد واحد." crumbs={[{ label: 'خدماتنا' }]} />
      <ServicesGrid page />
      <section className="mx-auto max-w-6xl px-5 pb-16">
        <h2 className="font-display text-2xl font-bold">تعرّف على أقسامنا الرئيسية</h2>
        <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {categories.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/products/${c.slug}/`}
                className="block truncate rounded-full border border-line px-3 py-2.5 text-center text-xs transition hover:border-gold hover:text-gold sm:px-5 sm:text-sm"
              >
                {c.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
