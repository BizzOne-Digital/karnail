import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { serverPublicApi } from '@/services/server-public-api';
import { resolveBlogHeroImage } from '@/lib/blog-heroes';
import { formatDate, getImageUrl } from '@/lib/utils';
import { JsonLd, breadcrumbJsonLd } from '@/components/public/JsonLd';
import { getSiteUrl } from '@/lib/site-url';
import { pageMeta } from '@/lib/seo';
import { getStaticArticle } from '@/lib/static-articles';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const { slug } = await params;
    const blog = await serverPublicApi.getBlog(slug);
    const heroSrc = resolveBlogHeroImage(blog.slug, blog.heroImage);
    const meta = pageMeta({
      title: blog.seoTitle || `${blog.title} | Sukh Khokhar`,
      description: blog.seoDescription || blog.excerpt,
      path: `/blog/${blog.slug}`,
      image: heroSrc ? { url: getImageUrl(heroSrc), alt: blog.title } : undefined,
    });
    return { ...meta, openGraph: { ...meta.openGraph, type: 'article' } };
  } catch {
    return { title: 'Journal' };
  }
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  let blog;
  try {
    blog = await serverPublicApi.getBlog(slug);
  } catch {
    notFound();
  }

  const heroSrc = resolveBlogHeroImage(blog.slug, blog.heroImage);

  const article = getStaticArticle(blog.slug);
  const dateModified = article?.dateModified || blog.publishDate;
  const faqs = article?.faqs ?? [];
  const related = (await serverPublicApi.getBlogs({ limit: 20 }).catch(() => ({ data: [] })))
    .data.filter((p) => p.slug !== blog.slug)
    .slice(0, 2);
  const siteUrl = getSiteUrl();
  const postUrl = `${siteUrl}/blog/${blog.slug}`;
  const heroUrl = heroSrc ? new URL(getImageUrl(heroSrc), siteUrl).toString() : undefined;
  const blogPosting = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: blog.title,
    description: blog.seoDescription || blog.excerpt,
    datePublished: new Date(blog.publishDate).toISOString(),
    dateModified: new Date(dateModified).toISOString(),
    author: { '@type': 'Person', '@id': `${siteUrl}/#person`, name: 'Sukh D. H. Khokhar' },
    publisher: { '@id': `${siteUrl}/#person` },
    mainEntityOfPage: postUrl,
    ...(heroUrl ? { image: heroUrl } : {}),
  };

  return (
    <article>
      <JsonLd data={blogPosting} />
      {article?.howTo && (
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'HowTo',
            name: article.howTo.name,
            step: article.howTo.steps.map((st, i) => ({
              '@type': 'HowToStep',
              position: i + 1,
              name: st.name,
              text: st.text,
            })),
          }}
        />
      )}
      {faqs.length > 0 && (
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          }}
        />
      )}
      <JsonLd
        data={breadcrumbJsonLd(siteUrl, [
          { name: 'Author Blog', path: '/blog' },
          { name: blog.title, path: `/blog/${blog.slug}` },
        ])}
      />
      <div className="relative h-[50vh] min-h-[400px]">
        {heroSrc && (
          <Image src={getImageUrl(heroSrc)} alt={blog.title} fill className="object-cover" priority />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-gallery-black via-gallery-black/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 max-w-4xl mx-auto">
          <p className="text-aged-gold text-sm mb-2">{formatDate(blog.publishDate)}{article ? ` · Updated ${formatDate(dateModified)}` : ''} · {blog.readingTime} min read</p>
          <h1 className="font-display text-4xl md:text-5xl text-warm-cream">{blog.title}</h1>
          <p className="text-muted-beige mt-2">By {blog.author}</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-16">
        <div className="prose-content" dangerouslySetInnerHTML={{ __html: blog.content }} />
      </div>

      {related.length > 0 && (
        <div className="max-w-3xl mx-auto px-4 pb-10">
          <h2 className="font-display text-2xl text-warm-cream mb-4">More from the blog</h2>
          <ul className="space-y-3">
            {related.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="text-aged-gold hover:text-warm-cream transition-colors">
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="max-w-3xl mx-auto px-4 pb-16">
        <Link href="/blog" className="text-aged-gold hover:text-warm-cream transition-colors">← Back to Journal</Link>
      </div>
    </article>
  );
}
