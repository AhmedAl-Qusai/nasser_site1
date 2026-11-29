import Link from 'next/link';
import { Footprints } from 'lucide-react';
export default function StudioTeaser() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:gap-12 md:py-28">
      <div data-r="mask" className="arch relative mx-auto aspect-[4/5] w-full max-w-[400px] overflow-hidden bg-sand">
        <img src="/images/works/bedrooms/bedrooms-02.jpg" alt="تصميم غرفة نوم متناسقة من بنيان" className="kb h-full w-full object-cover" loading="lazy" width={800} height={1000} />
        <span className="ringp absolute bottom-6 left-1/2 grid h-14 w-14 -translate-x-1/2 place-items-center rounded-full bg-brass text-brass">
          <Footprints className="text-pine" />
        </span>
      </div>
      <div data-r>
        <h2 className="font-display text-[1.85rem] font-bold leading-snug sm:text-4xl md:text-5xl">امشِ داخل خزانتك وغرفتك قبل التصنيع</h2>
        <p className="mt-4 max-w-md text-muted">ادخل غرفة الملابس أو غرفة النوم أو ركن القهوة وتجوّل فيها بحرية: افتح الأبواب، وبدّل لون الخشب والمقابض ونوع الأبواب، وشغّل الإضاءة المخفية، ثم أرسل تصميمك لنا عبر واتساب.</p>
        <Link href="/studio/" className="mt-8 inline-block rounded-full bg-pine px-8 py-4 font-medium text-white transition hover:-translate-y-0.5 hover:bg-pine2 dark:bg-brass dark:text-pine">
          ادخل الاستوديو
        </Link>
      </div>
    </section>
  );
}
