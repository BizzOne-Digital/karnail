import type { BlogPost } from '@/types';

/**
 * Articles published from code (SEO brief, Nov 2026). They are merged with the CMS blog posts
 * (MongoDB) in public-data.ts, so they appear at /blog/<slug>, in the blog list and in the sitemap.
 * A CMS post with the same slug takes priority.
 */
export interface StaticArticle extends BlogPost {
  dateModified: string;
  faqs: { question: string; answer: string }[];
}

const PUBLISHED = '2026-11-30T09:00:00.000Z';

export const STATIC_ARTICLES: StaticArticle[] = [
  {
    _id: 'static-what-is-a-mural',
    slug: 'what-is-a-mural',
    title: 'What Is a Mural? History, Types and Why Murals Matter',
    excerpt:
      'Learn what a mural is, where the art form comes from, the main types (fresco, mosaic, painted walls) and how murals shape Calgary and other cities.',
    author: 'Sukh D. H. Khokhar',
    heroImage: '/blog/murals-bringing-art-to-life.jpg',
    categories: ['Murals', 'Author Blog'],
    tags: ['what is a mural', 'mural art', 'types of murals', 'Calgary murals', 'custom mural'],
    publishDate: PUBLISHED,
    dateModified: PUBLISHED,
    isPublished: true,
    isFeatured: false,
    readingTime: 8,
    seoTitle: 'What Is a Mural? History, Types and Why They Matter',
    seoDescription:
      'What is a mural? Learn the history of mural painting, the main types (fresco, mosaic, painted walls), and how murals shape Calgary and other cities.',
    faqs: [
      {
        question: 'What is a mural in simple words?',
        answer:
          'A mural is a picture painted or applied directly onto a wall, ceiling or other permanent surface, so the artwork becomes part of the building.',
      },
      {
        question: 'What is the difference between a mural and a painting?',
        answer:
          'A painting is made on a portable surface such as canvas and hung in a space. A mural is created on or fixed to the wall itself and is designed for that exact location.',
      },
      {
        question: 'What are the main types of murals?',
        answer:
          'The main types are fresco, mosaic, marouflage, painted wall murals, street art and printed or digital murals.',
      },
      {
        question: 'How long does a mural last?',
        answer:
          'It depends on the method and location. Ceramic and concrete murals can last for decades. Outdoor painted murals last longer with good wall preparation and a protective coating.',
      },
      {
        question: 'How do I commission a mural in Calgary?',
        answer:
          'Decide the wall, theme, timeline and budget, then contact a mural artist to discuss ideas and receive a design and quote. You can start by sending a message through the Contact page.',
      },
    ],
    content: `
<p>Walk through almost any city and you will pass one: a wall that has stopped being a wall and become a picture. It might be a quiet landscape on the side of a bakery, a giant portrait on an office block, or a painted story running along a school corridor.</p>
<p>That is a mural. This guide explains what a mural is, where the art form comes from, the main types you will come across, and why murals have such a strong effect on the places we live. If you are thinking about commissioning one, there is a short section on that too.</p>

<h2>What is a mural?</h2>
<p>A mural is a piece of artwork painted or applied directly onto a wall, ceiling or other permanent surface. The word comes from the Latin <em>murus</em>, meaning wall. What sets a mural apart from a framed painting is simple: the artwork and the architecture are one thing. The wall is the canvas, and the room or building is the frame.</p>
<p>A painting hangs in a space. A mural becomes part of it.</p>

<h2>A short history of murals</h2>
<p>People have been painting on walls for as long as there have been walls to paint on. Cave paintings can be seen as the first murals. Ancient civilisations decorated temples, tombs and palaces with scenes of gods, rulers and daily life, and the habit has never really stopped.</p>
<p>In the twentieth century, the word reached a much wider audience through Mexican muralism. Artists such as Diego Rivera, David Alfaro Siqueiros and José Clemente Orozco painted huge public walls about history, work and community, and showed that art could belong to everyone and not only to galleries. Since then, murals have appeared everywhere from schoolyards to city centres, often as a way for communities to tell their own stories.</p>

<h2>The main types of murals</h2>
<ul>
<li><strong>Fresco:</strong> paint applied to fresh, wet plaster, so the colour becomes part of the wall as it dries. One of the oldest and most durable methods.</li>
<li><strong>Mosaic:</strong> an image built from small pieces of stone, glass or ceramic fixed to a surface.</li>
<li><strong>Marouflage:</strong> a painting made on canvas and then mounted onto a wall. Useful when the artwork must be made in a studio.</li>
<li><strong>Painted wall mural:</strong> the most familiar kind today: acrylic or other paints applied directly to an interior or exterior wall, often sealed for protection.</li>
<li><strong>Street art and graffiti:</strong> often unplanned and sometimes political. It is the most debated category, though many cities now commission it legally as public art.</li>
<li><strong>Printed or digital mural:</strong> a large image printed and applied to a wall. Quick to install, though it lacks the hand-made quality of paint.</li>
</ul>
<p>Durability depends on the method. Ceramic and concrete murals are tough, while outdoor painted murals face weather, sunlight and the risk of being painted over, which is why a good sealant and surface preparation matter.</p>

<h2>Why murals matter</h2>
<ul>
<li><strong>They make art free and public.</strong> Anyone walking past can see a mural. No ticket, no gallery, no barrier.</li>
<li><strong>They change how a place feels.</strong> A blank wall can feel neglected. A mural gives it character and often a sense of pride.</li>
<li><strong>They tell local stories.</strong> Murals often carry a neighbourhood’s history, culture and values.</li>
<li><strong>They bring people together.</strong> Community murals are painted by many hands, and the process itself builds connection.</li>
<li><strong>They support local artists.</strong> Commissions and festivals give working artists a way to be seen and paid.</li>
</ul>

<h2>Murals in Calgary</h2>
<p>Calgary has a lively mural scene. The best-known example is YYC BUMP, which began in 2017 as the Beltline Urban Murals Project and has grown into one of the city’s largest public art festivals, with new murals, free mural tours and other events held each summer. The City of Calgary also runs public art programs, including community microgrants that help fund neighbourhood art projects. If you want to see murals for yourself, a self-guided walk through the Beltline is a good place to begin.</p>
<p>Check the current dates and mural map at yycbump.ca and the City of Calgary public art pages before planning a visit.</p>

<h2>How a mural is made</h2>
<ol>
<li><strong>The idea.</strong> The artist and client agree on theme, size, location and style.</li>
<li><strong>The design.</strong> A sketch or digital mock-up shows how the image will fit the wall.</li>
<li><strong>Surface preparation.</strong> The wall is cleaned, repaired and primed. This step decides how long the mural lasts.</li>
<li><strong>Transfer.</strong> The design is scaled up onto the wall, often using a grid or projector.</li>
<li><strong>Painting.</strong> Colour is built up in layers, from large shapes to fine detail.</li>
<li><strong>Protection.</strong> A protective coat guards the paint against light, moisture and wear.</li>
</ol>

<h2>Thinking of commissioning a mural?</h2>
<p>A custom mural can turn a home, studio, restaurant, school or office into a place people remember. Before you contact an artist, it helps to know:</p>
<ul>
<li>The wall size, and whether it is inside or outside.</li>
<li>The mood and theme you want, such as calm, joyful, spiritual or historical.</li>
<li>Your timeline and rough budget.</li>
<li>Whether you need building or landlord permission.</li>
</ul>
<p><strong>Work with a Calgary mural artist.</strong> Sukh D. H. Khokhar is a multimedia mural artist and illustrator based in Calgary whose work is rooted in spiritual consciousness and the beauty of nature. Browse paintings and murals in the <a href="/gallery">Gallery</a>, read the <a href="/about">artist statement</a>, or send a message through the <a href="/contact">Contact page for custom mural enquiries</a>.</p>

<h2>Frequently asked questions</h2>
<h3>What is a mural in simple words?</h3>
<p>A mural is a picture painted or applied directly onto a wall, ceiling or other permanent surface, so the artwork becomes part of the building.</p>
<h3>What is the difference between a mural and a painting?</h3>
<p>A painting is made on a portable surface such as canvas and hung in a space. A mural is created on or fixed to the wall itself and is designed for that exact location.</p>
<h3>What are the main types of murals?</h3>
<p>The main types are fresco, mosaic, marouflage, painted wall murals, street art and printed or digital murals.</p>
<h3>How long does a mural last?</h3>
<p>It depends on the method and location. Ceramic and concrete murals can last for decades. Outdoor painted murals last longer with good wall preparation and a protective coating.</p>
<h3>How do I commission a mural in Calgary?</h3>
<p>Decide the wall, theme, timeline and budget, then contact a mural artist to discuss ideas and receive a design and quote. You can start by sending a message through the <a href="/contact">Contact page</a>.</p>

<p><small>Sources used: Britannica (Mural painting), Wikipedia (Mural), Art in Context (What is a mural), YYC BUMP and City of Calgary public art pages. Artist details are from sukhkhokhar.com.</small></p>
`,
  },
  {
    _id: 'static-poems-about-love-beyond-death',
    slug: 'poems-about-love-beyond-death',
    title: 'Poems About Love Beyond Death: A Gentle Reading List',
    excerpt:
      'Looking for poems about love that outlasts death? Discover comforting classic poems about eternal love, loss and life after death, and why they still move us.',
    author: 'Sukh D. H. Khokhar',
    heroImage: '/blog/the-mystery-behind-the-canvas.jpg',
    categories: ['Poetry', 'Author Blog'],
    tags: ['poems about love after death', 'poems about life after death', 'mystical poetry', 'funeral poems'],
    publishDate: PUBLISHED,
    dateModified: PUBLISHED,
    isPublished: true,
    isFeatured: false,
    readingTime: 7,
    seoTitle: 'Poems About Love Beyond Death: A Gentle Reading List',
    seoDescription:
      'Looking for poems about love that outlasts death? Discover comforting classic poems about eternal love, loss and life after death, and why they still move us.',
    faqs: [
      {
        question: 'What is a good poem about love after death?',
        answer:
          '“Annabel Lee” by Edgar Allan Poe and “Death Be Not Proud” by John Donne are two of the most famous. Both treat love and the soul as stronger than death.',
      },
      {
        question: 'What poems are read at funerals?',
        answer:
          'Common choices include John Donne’s “Death Be Not Proud” and Christina Rossetti’s “When I Am Dead, My Dearest,” along with shorter comforting verses.',
      },
      {
        question: 'Are there poems about angels and the afterlife?',
        answer:
          'Yes. Poe’s “Annabel Lee” mentions angels, and mystical poetry more broadly explores angels, spirits and the passage between life and death.',
      },
      {
        question: 'Can I write my own poem for a memorial?',
        answer:
          'Absolutely. A few honest lines about a shared memory often move people more than a famous poem. Keep it simple and speak from the heart.',
      },
      {
        question: 'Is it all right to use a modern poem at a funeral?',
        answer:
          'Often yes for private readings, but if you plan to print or publish the text, check the copyright first. Public-domain poems are the safest choice.',
      },
    ],
    content: `
<p>When someone we love dies, ordinary words often stop working. We reach for something older and quieter instead. For centuries, poets have tried to answer the question that sits underneath every goodbye: does love end when life does?</p>
<p>This reading list gathers some of the best-loved poems about love, loss and life after death. Whether you are grieving, preparing a tribute, choosing a reading for a memorial, or simply drawn to the subject, these poems offer company and comfort.</p>

<h2>Why we turn to poetry in grief</h2>
<p>Poetry works in grief because it does not try to fix anything. A good poem does not tell you to feel better. It says: this is what it feels like, and you are not alone. Short lines, strong images and rhythm give shape to feelings that are too large for plain speech.</p>
<blockquote>Grief is love with nowhere to go. Poetry gives it somewhere to land.</blockquote>

<h2>Classic poems about love that outlasts death</h2>
<h3>“Annabel Lee” by Edgar Allan Poe</h3>
<p>Poe’s ballad tells of a love so strong that death cannot break it. The speaker insists that even the angels were envious of their happiness, and that neither angels nor demons can separate his soul from hers. It is dark, musical and unforgettable, and it is a good choice for readers who like their poetry with a touch of the supernatural.</p>
<h3>“Death Be Not Proud” by John Donne</h3>
<p>Donne speaks to death directly and refuses to be afraid of it. The closing lines carry the poem’s central hope:</p>
<blockquote>“One short sleep past, we wake eternally, / And death shall be no more; Death, thou shalt die.”</blockquote>
<p>It is often read at funerals because it turns the fear of death into a promise of something beyond it.</p>
<h3>“When I Am Dead, My Dearest” by Christina Rossetti</h3>
<p>Rossetti’s tone is soft and unsentimental. The speaker asks not to be mourned with sad songs but to be remembered gently, under green grass and dew. The poem is short and calm, which makes it a good fit for a card or a quiet reading.</p>

<h2>Shorter pieces for cards and tributes</h2>
<p>Not every moment needs a long poem. For sympathy cards and memorial flowers, many people prefer four to eight lines that say one thing clearly. Look for public-domain verses or write a few lines of your own. Personal words, even simple ones, are often remembered longest.</p>

<h2>Common themes in poems about life after death</h2>
<ul>
<li><strong>Love continues.</strong> The relationship does not end but changes shape.</li>
<li><strong>Nature as comfort.</strong> Grass, sky, light and seasons stand for renewal.</li>
<li><strong>Presence in absence.</strong> The loved one is felt in small, everyday things.</li>
<li><strong>Reunion.</strong> Many poems imagine meeting again, in another place or another life.</li>
<li><strong>Acceptance.</strong> Over time, grief and gratitude can sit side by side.</li>
</ul>

<h2>Mystical poetry: where angels and ghosts meet love</h2>
<p>Some poets go further than comfort and imagine the journey itself: the crossing between worlds, the guardian who watches over us, the soul that returns. This is the territory of mystical poetry, where angels, spirits and ghosts are not frightening but part of a spiritual story about love and light.</p>
<p>Calgary writer and artist Sukh D. H. Khokhar works in exactly this space. Her poetry and fiction explore the connection between the visible and invisible worlds and portray spiritual journeys from darkness into light. Her illustrated mystical adventure <em>Dark Mystery: Spellbound – Arose from the Ashes</em> follows an angel, disguised as a prince, who is turned into a ghost by a jealous demon and trapped in time. Through remorse, perseverance and faith, he finds the strength to cross time and space and reunite with the woman he loves.</p>
<p><strong>Explore the poetry and books.</strong> Read excerpts and see editions of the Dark Mystery poetry eBook on the <a href="/books">Books page</a>, or visit the <a href="/about">About page</a> to read the artist statement behind the work.</p>

<h2>How to choose a poem for a funeral or memorial</h2>
<ul>
<li><strong>Think about the person.</strong> Was their taste gentle, funny, spiritual or practical? Match the tone.</li>
<li><strong>Keep it short for a live reading.</strong> Two to four minutes is plenty.</li>
<li><strong>Read it aloud first.</strong> A poem that looks good on paper may be hard to say.</li>
<li><strong>Choose someone steady to read it.</strong> A calm, clear voice matters more than a performance.</li>
<li><strong>Check the rights.</strong> Poems by Poe, Donne and Rossetti are in the public domain. Modern poems may need permission.</li>
</ul>

<h2>Frequently asked questions</h2>
<h3>What is a good poem about love after death?</h3>
<p>“Annabel Lee” by Edgar Allan Poe and “Death Be Not Proud” by John Donne are two of the most famous. Both treat love and the soul as stronger than death.</p>
<h3>What poems are read at funerals?</h3>
<p>Common choices include John Donne’s “Death Be Not Proud” and Christina Rossetti’s “When I Am Dead, My Dearest,” along with shorter comforting verses.</p>
<h3>Are there poems about angels and the afterlife?</h3>
<p>Yes. Poe’s “Annabel Lee” mentions angels, and mystical poetry more broadly explores angels, spirits and the passage between life and death.</p>
<h3>Can I write my own poem for a memorial?</h3>
<p>Absolutely. A few honest lines about a shared memory often move people more than a famous poem. Keep it simple and speak from the heart.</p>
<h3>Is it all right to use a modern poem at a funeral?</h3>
<p>Often yes for private readings, but if you plan to print or publish the text, check the copyright first. Public-domain poems are the safest choice.</p>

<p><small>Sources used for poem details: poetry collections and guides from LoveToKnow, Legacy, Reader’s Digest and Bustle, plus the public-domain texts of the poems named. Book details are from sukhkhokhar.com/books.</small></p>
`,
  },
];

export function getStaticArticle(slug: string): StaticArticle | undefined {
  return STATIC_ARTICLES.find((a) => a.slug === slug);
}
