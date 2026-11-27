import { ABOUT_AUTHOR_PORTRAIT, BRAND_LOGO } from '@/lib/brand';
import { absolutePublicUrl, getSiteUrl } from '@/lib/site-url';

const siteDescription =
  'Calgary mystery writer, poet and mural artist Sukh D. H. Khokhar. Explore The Mystery of the Rose, the Dark Mystery poetry eBook and original paintings.';

const BOOKS = [
  {
    id: 'mystery-of-the-rose-return-of-the-prince',
    name: 'The Mystery of the Rose: The Return of the Prince',
    image: '/books/mystery-rose-return-prince-2027.jpg',
    description:
      'A magical love story from India under British rule and the debut historical mystery novel by Calgary author Sukh D. H. Khokhar. The 2013 edition is sold out; a 2027 edition is forthcoming.',
    format: 'https://schema.org/Hardcover',
    datePublished: '2013',
  },
  {
    id: 'dark-mystery-demon-ghost',
    name: "Dark Mystery: I am a Demon, I'm a Ghost",
    image: '/books/dark-mystery-i-am-a-demon-2013.png',
    description:
      'An illustrated poetry eBook of dark mystery verse about demons, ghosts and the spiritual journey from darkness into light, by Calgary poet Sukh D. H. Khokhar.',
    format: 'https://schema.org/EBook',
    datePublished: '2013',
  },
  {
    id: 'dark-mystery-spellbound-2027',
    name: 'Dark Mystery: Spellbound',
    image: '/books/dark-mystery-spellbound-2027.jpg',
    description:
      'The 2027 Edition illustrated mystical adventure eBook, the story of a ghost prince trapped in time, with 84 full-color paintings by Sukh D. H. Khokhar.',
    format: 'https://schema.org/EBook',
  },
  {
    id: 'arose-from-the-ashes-2027',
    name: 'Arose from the Ashes',
    image: '/books/dark-mystery-spellbound-2027.jpg',
    description:
      'Arose from the Ashes, the 2027 Edition companion to Dark Mystery: Spellbound, a mystical adventure by Calgary author and mural artist Sukh D. H. Khokhar.',
    format: 'https://schema.org/EBook',
  },
];

export function SiteJsonLd() {
  const siteUrl = getSiteUrl();
  const logoUrl = absolutePublicUrl(BRAND_LOGO);

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: 'Sukh D. H. Khokhar',
        description: siteDescription,
        inLanguage: 'en-CA',
        publisher: { '@id': `${siteUrl}/#organization` },
      },
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: 'Sukh D. H. Khokhar',
        url: siteUrl,
        logo: {
          '@type': 'ImageObject',
          url: logoUrl,
        },
      },
      {
        '@type': 'Person',
        '@id': `${siteUrl}/#person`,
        name: 'Sukh D. H. Khokhar',
        url: siteUrl,
        alternateName: 'Sukh Khokhar',
        jobTitle: 'Mystery writer, poet and mural artist',
        description:
          'Calgary-based Canadian mystery writer, poet, multimedia mural artist, illustrator and educator.',
        image: absolutePublicUrl(ABOUT_AUTHOR_PORTRAIT),
        homeLocation: {
          '@type': 'Place',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Calgary',
            addressRegion: 'AB',
            addressCountry: 'CA',
          },
        },
        award: [
          "Governor General's Commemorative Medal",
          'Longlisted, 2013 Crossword Book Award',
        ],
        sameAs: ['https://www.artpal.com/sukh2'],
      },
      ...BOOKS.map((b) => ({
        '@type': 'Book',
        '@id': `${siteUrl}/books#${b.id}`,
        name: b.name,
        author: { '@id': `${siteUrl}/#person` },
        url: `${siteUrl}/books`,
        image: absolutePublicUrl(b.image),
        description: b.description,
        bookFormat: b.format,
        inLanguage: 'en',
        ...(b.datePublished ? { datePublished: b.datePublished } : {}),
      })),
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
