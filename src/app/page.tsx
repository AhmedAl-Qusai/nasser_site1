import Hero from '@/components/Hero';
import WorksStrip from '@/components/WorksStrip';
import WhyUs from '@/components/WhyUs';
import ServicesGrid from '@/components/ServicesGrid';
import CostCalculator from '@/components/CostCalculator';
import Bundles from '@/components/Bundles';
import BeforeAfter from '@/components/BeforeAfter';
import RoomHotspots from '@/components/RoomHotspots';
import QualityPassport from '@/components/QualityPassport';
import Process from '@/components/Process';
import StudioTeaser from '@/components/StudioTeaser';
import Testimonials from '@/components/Testimonials';
import FaqSection from '@/components/FaqSection';
import ConsultForm from '@/components/ConsultForm';
import { getFeatured } from '@/lib/works';
export default function Home() {
  return (
    <>
      <Hero />
      <WorksStrip />
      <BeforeAfter items={getFeatured()} />
      <ServicesGrid />
      <WhyUs />
      <section id="calculator" className="px-4 pb-14 sm:px-5 sm:pb-20 md:pb-32">
        <div data-r className="mx-auto mb-8 max-w-2xl text-center">
          <h2 className="font-display text-[1.85rem] font-bold leading-snug sm:text-4xl md:text-5xl">احسب تكلفة الخزائن والخشبيات في 30 ثانية</h2>
          <p className="mt-3 text-muted">تسعير فوري بالمتر المربع للخزائن والخشبيات، أما بقية الأقسام فتُسعَّر حسب التصميم والمساحة والاتفاق بعد المعاينة المجانية.</p>
        </div>
        <CostCalculator />
      </section>
      <Bundles />
      <RoomHotspots />
      <QualityPassport />
      <div className="pt-14 sm:pt-20 md:pt-32">
        <Process />
      </div>
      <StudioTeaser />
      <Testimonials />
      <FaqSection />
      <ConsultForm />
    </>
  );
}
