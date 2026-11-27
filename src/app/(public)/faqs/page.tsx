import { Metadata } from 'next';
import { serverPublicApi } from '@/services/server-public-api';
import { SectionHero } from '@/components/public/SectionHero';
import { FAQAccordion } from '@/components/public/FAQAccordion';
import { Button } from '@/components/ui/Button';
import { SEO } from '@/lib/page-seo';
import { pageMeta } from '@/lib/seo';
import { JsonLd, breadcrumbJsonLd } from '@/components/public/JsonLd';
import { getSiteUrl } from '@/lib/site-url';


export async function generateMetadata(): Promise<Metadata> {
  return pageMeta({ ...SEO.faqs, path: '/faqs' });
}

export default async function FAQsPage() {
  const [page, faqs] = await Promise.all([
    serverPublicApi.getPage('faqs').catch(() => null),
    serverPublicApi.getFAQs(),
  ]);

  const hero = page?.sections?.find((s) => s.sectionKey === 'hero');

  const siteUrl = getSiteUrl();
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <>
      {faqs.length > 0 && <JsonLd data={faqSchema} />}
      <JsonLd data={breadcrumbJsonLd(siteUrl, [{ name: 'FAQs', path: '/faqs' }])} />
      <SectionHero
        eyebrow={hero?.eyebrow || 'FAQs'}
        heading={hero?.heading || 'Frequently Asked Questions'}
        description={hero?.description}
        backgroundImage={hero?.backgroundImage}
      />

      <section className="py-10 sm:py-16 md:py-24 bg-gallery-black overflow-x-hidden">
        <div className="max-w-3xl mx-auto px-4">
          <FAQAccordion faqs={faqs} />
        </div>
      </section>

      <section className="py-24 bg-soft-black text-center">
        <h2 className="font-display text-3xl text-warm-cream mb-6">Still Have Questions?</h2>
        <Button href="/contact" size="lg">Contact Us</Button>
      </section>
    </>
  );
}
