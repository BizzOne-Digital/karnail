import type { StaticArticle } from '@/lib/static-articles';

/** Articles 1-3 of the December 2026 SEO batch (published from code, merged with CMS posts). */
const PUBLISHED = '2026-12-18T09:00:00.000Z';

export const MORE_ARTICLES: StaticArticle[] = [
  {
    _id: 'static-how-to-write-a-mystery-novel',
    slug: 'how-to-write-a-mystery-novel',
    title: 'How to Write a Mystery Novel: 7 Simple Steps for Beginners',
    excerpt:
      'Learn how to write a mystery novel in 7 simple steps: plan the crime, plant clues, build suspects and write a surprising ending. A Calgary author’s guide.',
    author: 'Sukh D. H. Khokhar',
    heroImage: '/blog/the-mystery-behind-the-canvas.jpg',
    categories: ['Writing Tips', 'Author Blog'],
    tags: ['how to write a mystery novel', 'mystery writing tips', 'red herring', 'Calgary mystery writer'],
    publishDate: PUBLISHED,
    dateModified: PUBLISHED,
    isPublished: true,
    isFeatured: false,
    readingTime: 6,
    seoTitle: 'How to Write a Mystery Novel: 7 Steps for Beginners',
    seoDescription:
      'Learn how to write a mystery novel in 7 simple steps: plan the crime, plant clues, build suspects and write a surprising ending. A Calgary author’s guide.',
    howTo: {
      name: 'How to write a mystery novel',
      steps: [
        { name: 'Start with the crime and the solution', text: 'Decide what happened, who did it and why, and write the true story in five or six lines. This is your secret map.' },
        { name: 'Build a detective the reader will follow', text: 'Give the detective one strength, one flaw and one personal reason to solve the case.' },
        { name: 'Create suspects with clear motives', text: 'Aim for three to five suspects. Each needs a motive and a secret to hide.' },
        { name: 'Plant clues and red herrings', text: 'Give the reader every clue the detective has, hide clues inside ordinary scenes, and add red herrings that point to the wrong person.' },
        { name: 'Outline the story from the end back to the start', text: 'Outline the crime, the first investigation, a surprise, a low point and the final reveal, with one clue or twist in each part.' },
        { name: 'Write fast, then add suspense', text: 'Write the first draft without polishing, then end chapters on a question or a new problem and keep scenes short when danger rises.' },
        { name: 'Revise for fairness and surprise', text: 'Read the story as if you did not know the ending, check a careful reader can solve it, and ask a friend who they suspected and why.' },
      ],
    },
    faqs: [
      { question: 'How long should a mystery novel be?', answer: 'Most mystery novels run between 70,000 and 90,000 words, but shorter mysteries can work well, especially for a first book.' },
      { question: 'Do I need to know who did it before I start?', answer: 'It helps a great deal. Knowing the solution lets you plant fair clues from the first chapter.' },
      { question: 'What is a red herring?', answer: 'A red herring is a false clue that leads the reader to suspect the wrong person. It keeps the reader guessing without breaking the rules of the story.' },
      { question: 'How many suspects should a mystery have?', answer: 'Three to five is a good range. Fewer feels too easy, and more can confuse the reader.' },
    ],
    content: `
<p><strong>About the author.</strong> Sukh D. H. Khokhar is a Calgary mystery writer, poet and mural artist, and the author of <em>The Mystery of the Rose</em>. <a href="/about">Read more about the author</a>.</p>
<p>A good mystery makes the reader ask one question on every page: what really happened? If you want to learn how to write a mystery novel, you do not need a perfect plot on day one. You need a clear crime, a few strong suspects and clues placed with care. These seven steps will take you from a blank page to a finished outline.</p>

<h2>Quick answer: how to write a mystery novel</h2>
<ol>
<li>Start with the crime and the solution.</li>
<li>Build a detective the reader will follow.</li>
<li>Create 3 to 5 suspects with clear motives.</li>
<li>Plant clues and red herrings.</li>
<li>Outline the story from the end back to the start.</li>
<li>Write fast, then add suspense.</li>
<li>Revise for fairness and surprise.</li>
</ol>

<h2>1. Start with the crime and the solution</h2>
<p>Most mysteries are built backwards. Before you write chapter one, decide what happened, who did it, and why. Write the true story in five or six lines. This is your secret map. Everything the reader sees will be a partly hidden version of it.</p>

<h2>2. Build a detective the reader will follow</h2>
<p>Your detective can be a police officer, a journalist or an ordinary person who stumbles into trouble. What matters is that the reader cares. Give them one strength, one flaw and one personal reason to solve the case. A flaw makes them human, and a personal reason keeps them going when the trail goes cold.</p>

<h2>3. Create suspects with clear motives</h2>
<p>Aim for three to five suspects. Each one needs a reason to want the crime to happen and a secret to hide. Not every secret is the crime. A suspect who lies about something small is a useful tool, because the reader will suspect them for the wrong reason.</p>
<ul>
<li><strong>Suspect 1:</strong> motive is money or debt; secret is a hidden loan.</li>
<li><strong>Suspect 2:</strong> motive is revenge; secret is an old argument.</li>
<li><strong>Suspect 3:</strong> motive is protecting someone; secret is a false alibi.</li>
</ul>

<h2>4. Plant clues and red herrings</h2>
<p>A fair mystery gives the reader every clue the detective has. Hide a clue inside an ordinary scene, such as a detail in a description or a line of dialogue. Then add a red herring, which is a clue that points to the wrong person. Use real clues and false ones in a similar way, so the reader cannot sort them easily.</p>
<ul>
<li>Place the first clue within the first three chapters.</li>
<li>Give each suspect at least one clue that points to them.</li>
<li>Reveal the most important clue before the solution, but make it easy to overlook.</li>
</ul>

<h2>5. Outline the story from the end back to the start</h2>
<p>Now write a simple outline. A common structure is: the crime, the first investigation, a surprise that changes the case, a low point where the detective fails, and the final reveal. Put one clue or one twist into each part so the middle never goes slack.</p>

<h2>6. Write fast, then add suspense</h2>
<p>Write the first draft without stopping to polish. Once it is done, go back and improve the suspense. End chapters on a question or a new problem. Keep scenes short when the danger rises, and let the reader breathe after a big reveal.</p>

<h2>7. Revise for fairness and surprise</h2>
<p>Read the story as if you did not know the ending. Can a careful reader solve it? If the answer is no, add a clue. If the answer is too easy, add a red herring or strengthen another suspect. Ask a friend to read it and tell you who they suspected and why.</p>

<p><strong>Want to see these ideas in a finished story?</strong> Read <em>The Mystery of the Rose</em> and the other <a href="/books">books by Sukh Khokhar</a>. You can also explore <a href="/blog/how-to-write-dark-mystery-poetry">How to Write Dark Mystery Poetry</a> or <a href="/contact">get in touch</a> with a question.</p>

<h2>Frequently asked questions</h2>
<h3>How long should a mystery novel be?</h3>
<p>Most mystery novels run between 70,000 and 90,000 words, but shorter mysteries can work well, especially for a first book.</p>
<h3>Do I need to know who did it before I start?</h3>
<p>It helps a great deal. Knowing the solution lets you plant fair clues from the first chapter.</p>
<h3>What is a red herring?</h3>
<p>A red herring is a false clue that leads the reader to suspect the wrong person. It keeps the reader guessing without breaking the rules of the story.</p>
<h3>How many suspects should a mystery have?</h3>
<p>Three to five is a good range. Fewer feels too easy, and more can confuse the reader.</p>
`,
  },
  {
    _id: 'static-how-to-commission-a-mural-calgary',
    slug: 'how-to-commission-a-mural-calgary',
    title: 'How to Commission a Mural in Calgary: A Simple Guide',
    excerpt:
      'Planning a mural in Calgary? Learn how to commission one: choose a wall, agree a design, plan the timeline and what to ask your mural artist first.',
    author: 'Sukh D. H. Khokhar',
    heroImage: '/blog/murals-bringing-art-to-life.jpg',
    categories: ['Murals', 'Author Blog'],
    tags: ['commission a mural Calgary', 'Calgary mural artist', 'custom mural', 'hire a muralist'],
    publishDate: PUBLISHED,
    dateModified: PUBLISHED,
    isPublished: true,
    isFeatured: false,
    readingTime: 5,
    seoTitle: 'How to Commission a Mural in Calgary: A Simple Guide',
    seoDescription:
      'Planning a mural in Calgary? Learn how to commission one: choose a wall, agree a design, plan the timeline and what to ask your mural artist first.',
    howTo: {
      name: 'How to commission a mural in Calgary',
      steps: [
        { name: 'Choose the wall and check permission', text: 'Decide where the mural goes and get written permission from a landlord or condo board if needed. Ask whether any city rules apply to outdoor walls.' },
        { name: 'Decide the theme and the feeling', text: 'Choose a direction and mood, such as calm, bold or playful, and think about who will see the wall every day.' },
        { name: 'Look at the artist’s past work', text: 'Browse the artist’s portfolio to see if the style, colours, detail and scale fit your space.' },
        { name: 'Share your ideas, size and photos', text: 'Send photos of the wall, its approximate width and height, whether it is indoors or outdoors, your theme and colours, and your target date.' },
        { name: 'Agree the design, timeline and cost in writing', text: 'Agree the design, the number of changes, the start and finish dates, the materials and the total cost, and ask for a sketch before painting starts.' },
        { name: 'Prepare the wall and the space', text: 'Repair cracks, remove loose paint and clear the area. Outdoor walls may need a primer or sealant.' },
        { name: 'Paint, review and enjoy', text: 'Check in at agreed points during the work and ask about caring for the finished mural.' },
      ],
    },
    faqs: [
      { question: 'How much does a mural cost?', answer: 'The price depends on the size, the detail, the wall and the materials. The best way to find out is to share your wall measurements and ideas and ask for a quote.' },
      { question: 'How long does a mural take?', answer: 'Small indoor murals may take a few days, while large or detailed walls take longer. Weather can also affect outdoor work.' },
      { question: 'Can a mural be painted on any wall?', answer: 'Most walls can be painted once they are clean and properly prepared. Very damp or crumbling walls may need repair first.' },
      { question: 'Do I need to choose the design myself?', answer: 'No. You can share a theme or a few reference images, and the artist will suggest a design for your approval.' },
    ],
    content: `
<p><strong>About the author.</strong> Sukh D. H. Khokhar is a Calgary mural artist, mystery writer and poet. <a href="/gallery">See the mural gallery</a>.</p>
<p>A mural can turn a plain wall into the best part of a home, shop or office. If you want to commission a mural in Calgary, it helps to know how the process works before you contact an artist. This guide walks you through the steps, from choosing a wall to the finished painting.</p>

<h2>Quick answer: how to commission a mural</h2>
<ol>
<li>Choose the wall and check you have permission.</li>
<li>Decide the theme and the feeling you want.</li>
<li>Look at the artist’s past work.</li>
<li>Share your ideas, size and photos of the wall.</li>
<li>Agree on the design, timeline and cost in writing.</li>
<li>Prepare the wall and the space.</li>
<li>Paint, review and enjoy.</li>
</ol>

<h2>1. Choose the wall and check permission</h2>
<p>Start with where the mural will go. Indoor walls are simpler, while outdoor walls must handle sun, snow and wind. If you rent, or the building has a landlord or condo board, get written permission first. For outdoor and street-facing walls, ask whether any city rules apply.</p>

<h2>2. Decide the theme and the feeling</h2>
<p>You do not need a finished design. You only need a direction. Think about the mood, such as calm, bold or playful, and about who will see the wall every day. A cafe may want colour and energy. A bedroom may want something quiet.</p>

<h2>3. Look at the artist’s past work</h2>
<p>Look through the artist’s portfolio to see if their style fits your space. View the <a href="/gallery">mural and painting gallery</a> to see the range of work, and notice the colours, the detail and the scale.</p>

<h2>4. Share your ideas, size and photos</h2>
<p>When you get in touch, include these details so the artist can understand the job:</p>
<ul>
<li>Photos of the wall and the room around it.</li>
<li>The approximate width and height.</li>
<li>Whether it is indoors or outdoors.</li>
<li>Your theme, colours and any images you like.</li>
<li>The date you would like it finished.</li>
</ul>

<h2>5. Agree the design, timeline and cost in writing</h2>
<p>A clear agreement protects both sides. It should cover the design, the number of changes included, the start and finish dates, the materials and the total cost. Ask to see a sketch or digital mock-up before painting starts.</p>

<h2>6. Prepare the wall and the space</h2>
<p>A clean, smooth wall makes a better mural. Repair cracks, remove loose paint and clear furniture from the area. Outdoor walls may need a primer or sealant for protection. The artist will tell you what the wall needs.</p>

<h2>7. Paint, review and enjoy</h2>
<p>During the work, check in at agreed points, such as after the outline and before the final details. When it is finished, ask about caring for the mural, for example how to clean it safely.</p>

<p><strong>Planning a mural?</strong> Tell us about your wall and your idea. <a href="/contact">Contact Sukh Khokhar</a>. You can also read the <a href="/gallery">paintings and murals gallery</a>, the <a href="/about">artist statement</a> and our longer guide, <a href="/blog/how-to-commission-a-custom-mural">How to Commission a Custom Mural</a>.</p>

<h2>Frequently asked questions</h2>
<h3>How much does a mural cost?</h3>
<p>The price depends on the size, the detail, the wall and the materials. The best way to find out is to share your wall measurements and ideas and ask for a quote.</p>
<h3>How long does a mural take?</h3>
<p>Small indoor murals may take a few days, while large or detailed walls take longer. Weather can also affect outdoor work.</p>
<h3>Can a mural be painted on any wall?</h3>
<p>Most walls can be painted once they are clean and properly prepared. Very damp or crumbling walls may need repair first.</p>
<h3>Do I need to choose the design myself?</h3>
<p>No. You can share a theme or a few reference images, and the artist will suggest a design for your approval.</p>
`,
  },
  {
    _id: 'static-how-to-write-dark-mystery-poetry',
    slug: 'how-to-write-dark-mystery-poetry',
    title: 'How to Write Dark Mystery Poetry: 6 Tips and an Example',
    excerpt:
      'Want to write dark mystery poetry? Learn how to set a mood, use imagery and suspense, and end with a twist. Includes a short original example poem.',
    author: 'Sukh D. H. Khokhar',
    heroImage: '/blog/the-mystery-behind-the-canvas.jpg',
    categories: ['Poetry', 'Author Blog'],
    tags: ['dark mystery poetry', 'how to write mystery poetry', 'dark poetry tips', 'suspense in poetry'],
    publishDate: PUBLISHED,
    dateModified: PUBLISHED,
    isPublished: true,
    isFeatured: false,
    readingTime: 5,
    seoTitle: 'How to Write Dark Mystery Poetry: Tips and an Example',
    seoDescription:
      'Want to write dark mystery poetry? Learn how to set a mood, use imagery and suspense, and end with a twist. Includes a short original example poem.',
    faqs: [
      { question: 'Does dark poetry have to rhyme?', answer: 'No. Many strong dark poems use free verse. Rhyme can add a chant-like feeling, but it is a choice, not a rule.' },
      { question: 'How long should a mystery poem be?', answer: 'Short is often better. Six to twelve lines is enough to build a mood and land a twist.' },
      { question: 'Where do I find ideas for dark mystery poems?', answer: 'Look at ordinary places and ask what they might be hiding: an old house, an empty road, a letter without a name.' },
      { question: 'Can I write dark poetry without being gloomy?', answer: 'Yes. Dark mystery poetry is about suspense and curiosity, not sadness. The aim is wonder and a little chill.' },
    ],
    content: `
<p><strong>About the author.</strong> Sukh D. H. Khokhar is a Calgary poet, mystery writer and mural artist, and the author of the Dark Mystery poetry eBook. <a href="/books">Read about the eBook</a>.</p>
<p>Dark mystery poetry asks the reader to lean in. It uses shadows, secrets and unanswered questions to create a mood that lingers after the last line. You do not need to be an expert to try it. With a few simple tools, anyone can write a short poem that feels quiet, tense and strange.</p>

<h2>Quick answer: how to write dark mystery poetry</h2>
<ol>
<li>Pick a single secret or unanswered question.</li>
<li>Set the mood with place and time.</li>
<li>Use sharp, sensory images.</li>
<li>Hold back, and let the reader fill the gaps.</li>
<li>Control rhythm and sound.</li>
<li>End on a twist or an open question.</li>
</ol>

<h2>1. Pick a single secret or question</h2>
<p>Every strong mystery poem is built around one secret. Who left the door open? What is in the letter? Why does the house go silent at night? Choose one question and let the poem circle around it.</p>

<h2>2. Set the mood with place and time</h2>
<p>Dark poetry begins with atmosphere. Choose a setting that feels uneasy, such as an empty street at midnight, a locked room, or a house in winter. Name the time of day or the season. Small details tell the reader how to feel.</p>

<h2>3. Use sharp, sensory images</h2>
<p>Show the reader what they can see, hear and touch. Instead of writing “it was scary,” write “the floorboards counted my steps.” Strong imagery does the work that explanation cannot.</p>
<ul>
<li><strong>Sight:</strong> a candle that flickers when no one is near.</li>
<li><strong>Sound:</strong> a clock that stops at the same minute.</li>
<li><strong>Touch:</strong> a cold handle on a door that should be warm.</li>
</ul>

<h2>4. Hold back and let the reader fill the gaps</h2>
<p>Mystery lives in what is left unsaid. Do not explain the secret. Give two or three clues and trust the reader. The unanswered parts are what make a poem feel dark and alive.</p>

<h2>5. Control rhythm and sound</h2>
<p>Short lines can create tension, and long lines can feel like a slow walk down a hallway. Repeat a word or a sound to create an echo. Read the poem aloud and notice where it speeds up or slows down.</p>

<h2>6. End on a twist or an open question</h2>
<p>The final line should surprise the reader or leave a question hanging. A small twist, such as a detail that changes the meaning of the whole poem, is very effective.</p>

<h2>A short example</h2>
<blockquote>The clock stopped at midnight,<br />though no one touched its hands.<br />The candle bent toward the door<br />as if it understood.<br />Someone had been here.<br />Someone still is.</blockquote>
<p>Notice what the poem does: one setting, a few sharp images, one secret left unexplained, and a final line that changes how we read the rest.</p>

<p><strong>Want to read more dark mystery poems?</strong> Explore the Dark Mystery poetry eBook by Sukh Khokhar on the <a href="/books">Books page</a>, read the <a href="/about">artist statement</a>, or <a href="/contact">get in touch</a>. You may also like <a href="/blog/how-to-write-a-mystery-novel">How to Write a Mystery Novel</a> and <a href="/blog/poems-about-love-beyond-death">Poems About Love Beyond Death</a>.</p>

<h2>Frequently asked questions</h2>
<h3>Does dark poetry have to rhyme?</h3>
<p>No. Many strong dark poems use free verse. Rhyme can add a chant-like feeling, but it is a choice, not a rule.</p>
<h3>How long should a mystery poem be?</h3>
<p>Short is often better. Six to twelve lines is enough to build a mood and land a twist.</p>
<h3>Where do I find ideas for dark mystery poems?</h3>
<p>Look at ordinary places and ask what they might be hiding: an old house, an empty road, a letter without a name.</p>
<h3>Can I write dark poetry without being gloomy?</h3>
<p>Yes. Dark mystery poetry is about suspense and curiosity, not sadness. The aim is wonder and a little chill.</p>
`,
  },
];
