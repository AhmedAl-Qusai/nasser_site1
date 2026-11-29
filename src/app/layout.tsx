import type { Metadata, Viewport } from 'next';
import './globals.css';
import { site, siteUrl } from '@/data/siteConfig';
import { services16 } from '@/data/services16';
import { bundles } from '@/data/bundles';
import { safeJsonLd } from '@/lib/safe';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFab from '@/components/WhatsAppFab';
import RevealObserver from '@/components/RevealObserver';
import StickyCta from '@/components/StickyCta';
import Analytics from '@/components/Analytics';

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#2A1F1A' };
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'بنيان للديكورات BONYAN | ديكورات الأحساء: خزائن وغرف نوم وأثاث مخصص في الشرقية',
  description:
    'أفضل حلول الديكورات في الأحساء (الهفوف والمبرز) والدمام والخبر والجبيل والقطيف: تفصيل خزائن ملابس، غرف نوم، غرف ملابس، تكسيات خشبية، وحدات تلفزيون، ركن قهوة، أثاث مخصص ومطابخ بألواح 18 ملم وتصميم 3D.',
  keywords: [
    'ديكورات الاحساء',
    'ديكورات الأحساء',
    'بنيان للديكورات',
    'تفصيل خزائن الاحساء',
    'تفصيل غرف نوم الاحساء',
    'غرف ملابس الاحساء',
    'تفصيل خزائن الدمام والخبر',
    'تكسيات خشبية بديل الخشب',
    'أثاث مخصص طاولات ستائر كنب',
    'استوديو تصميم 3D',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    locale: 'ar_SA',
    siteName: 'بنيان للديكورات BONYAN',
    type: 'website',
    url: siteUrl,
    title: 'بنيان للديكورات BONYAN | ديكورات الأحساء والمنطقة الشرقية',
    description: 'أربعة عشر تخصصاً تحت سقف واحد: خزائن، غرف نوم، غرف ملابس، تكسيات خشبية، ركن قهوة، أثاث مخصص ومطابخ في الأحساء والدمام والخبر والجبيل والقطيف.',
    images: ['/images/works/bedrooms/bedrooms-08.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'بنيان للديكورات BONYAN | ديكورات الأحساء والشرقية',
    description: 'تصميم وتفصيل الخزائن وغرف النوم والأثاث بدقة المليمتر مع استوديو 3D تفاعلي.',
    images: ['/images/works/bedrooms/bedrooms-08.jpg'],
  },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : undefined,
};

const boot = `(function(){var d=document.documentElement;d.classList.add('js');try{var t=localStorage.getItem('bunyan-theme')||'light';var k=t==='dark'||(t==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);d.classList.toggle('dark',k)}catch(e){}})()`;

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  name: 'بنيان للديكورات BONYAN',
  alternateName: ['بنيان', 'BONYAN Interiors'],
  description:
    'تصميم وتفصيل الخزائن وغرف النوم وغرف الملابس والتكسيات الخشبية والأثاث المخصص والمطابخ في الأحساء والدمام والخبر والجبيل والقطيف.',
  url: siteUrl,
  logo: `${siteUrl}/images/logo.png`,
  image: `${siteUrl}/images/works/bedrooms/bedrooms-08.jpg`,
  telephone: `+${site.whatsapp}`,
  areaServed: ['الأحساء', 'الهفوف', 'المبرز', 'الدمام', 'الخبر', 'الجبيل', 'القطيف', 'المنطقة الشرقية'].map((n) => ({ '@type': 'City', name: n })),
  sameAs: [site.instagram, site.tiktok],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
      opens: '07:00',
      closes: '23:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Friday'],
      opens: '13:00',
      closes: '23:00',
    },
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: `+${site.whatsapp}`,
    contactType: 'customer service',
    areaServed: 'SA',
    availableLanguage: ['Arabic'],
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'خدمات وباقات بنيان للديكورات',
    itemListElement: [
      ...services16.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.title, description: s.desc },
      })),
      ...bundles.map((b) => ({
        '@type': 'Offer',
        name: `${b.title} (${b.discount})`,
        description: b.items.join(' · '),
      })),
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@500;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600&display=swap" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFab />
        <StickyCta />
        <RevealObserver />
        <Analytics />
      </body>
    </html>
  );
}
