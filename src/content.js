/* =========================================================================
   PATRON OF THE MOON — SITE CONTENT
   Everything you'll normally edit lives in this one file.

   • Anything written as [SQUARE BRACKETS] is a placeholder. The site treats
     it as "not filled in yet".
   • Image paths are relative to the /public folder,
     e.g. 'images/photos/portrait-01.jpg' → public/images/photos/portrait-01.jpg
   ========================================================================= */

// DRAFT MODE
// true  → missing content shows as dashed, labelled placeholders so you can
//         see what still needs adding (plus a small banner at the bottom).
// false → missing fields simply disappear. SET TO false BEFORE LAUNCH.
export const DRAFT_MODE = false

export const site = {
  name: 'Patron of the Moon',
  // Full public address, no trailing slash. Used for the sitemap and link previews.
  // e.g. 'https://yourname.github.io/patron-of-the-moon' or 'https://patronofthemoon.com'
  url: 'https://patronofthemoon.com',
  genres: ['Alternative', 'Dream Pop', 'Dream Rock', 'Indie Rock', 'Indie', 'Alternative Rock', 'Alt Rock'],
  // Band logo. Leave '' to use the typographic wordmark. e.g. 'images/logo/logo.png'
  logo: '',
  email: 'patronofthemoonband@gmail.com', // [ADD CONTACT EMAIL]
  credit: { name: 'Alexander Buhl', url: '' },
  // Visitor stats. Leave '' to turn off.
  // GoatCounter: your site code, e.g. 'patronofthemoon' (from patronofthemoon.goatcounter.com)
  // Cloudflare: 'cf:' + your token, e.g. 'cf:abc123...'
  analytics: 'patronofthemoonband',
}

// Social links. Only filled-in links appear on the live site.
export const socials = [
  { label: 'Instagram', url: 'https://www.instagram.com/patronofthemoonband' },
  { label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61596728814249' },
  { label: 'TikTok', url: 'https://www.tiktok.com/@patronofthemoon' },
  { label: 'YouTube', url: ' https://www.youtube.com/@PatronoftheMoon' },
  { label: 'Spotify', url: '[ADD SPOTIFY URL — WHEN AVAILABLE]' },
  { label: 'Bandcamp', url: 'https://patronofthemoon.bandcamp.com' }
]

// Small bits of interface copy. Edit freely or set to '' to remove.
export const copy = {
  heroWords: 'Did you hear what I tried to say?',
  photosLede: '',
  photosEmpty: 'Photographs are on their way.',
  showsLede: '',
  showsEmpty: 'No dates right now. Check back soon.',
  contactLabel: '',
  musicEmpty: 'New music soon.',
}

/* ---------------------------------- HOME ---------------------------------- */
/* ---------------------------------- HOME ---------------------------------- */
export const home = {
  // Large opening image. Leave src '' to use the built-in moonlit illustration.
  heroImage: { src: 'images/hero/hero.JPG', alt: '' },
  // The three big links under the hero, in order. photo: any image path in /public.
  signposts: [
    { id: 'about', label: 'About', href: 'about/', photo: 'images/photos/group-01.JPG' },
    { id: 'music', label: 'Music', href: 'music/', photo: 'images/photos/SeleneEPCover.png' },
    { id: 'shows', label: 'Shows', href: 'shows/', photo: 'images/photos/rehearsal-01.JPG' },
    { id: 'photos', label: 'Photos', href: 'photos/', photo: 'images/photos/aesthetic-01.JPG' },
  ],
}
/* ---------------------------------- ABOUT --------------------------------- */
export const about = {
  bio: [
    'Patron of the Moon is a Minneapolis indie band formed by a group of University of Minnesota engineering students who were supposed to be studying. They make hazy guitar music that falls somewhere between Her\'s, The Strokes, and The Backseat Lovers. Their songs are about being young now, and feeling like you showed up after the party ended.',
    '[PLACEHOLDER: FINAL BAND BIOGRAPHY — paragraph two (optional)]',
  ],
  // Band photo beside the bio. ratio e.g. '4/5', '3/4'; treatment: natural | cold | haze | mono
  photo: { src: 'images/photos/band.JPG', alt: '', ratio: '4/5', treatment: 'cold' },
  influences: ['Her\'s', 'The Backseat Lovers', 'The Strokes'],
}

// Video beside the bio on the About page.
export const aboutVideo = {
  title: 'Selene',
  venue: 'Huntington Bank Stadium',
  date: '2026-11-22',
  youtube: 'https://youtu.be/SWtOB0dqF9Y',
}

// Add or remove member blocks freely; the layout adapts.
export const members = [
  {
    name: 'Alexander Buhl',
    instrument: 'Vocals, Rhythm Guitar, Bass',
    description: '[ADD SHORT PERSONAL DESCRIPTION]',
    photo: { src: 'images/members/member-01.JPG', alt: '' },
  },
  {
    name: 'Joseph Meyerhofer',
    instrument: 'Lead Guitar',
    description: '[ADD SHORT PERSONAL DESCRIPTION]',
    photo: { src: 'images/members/member-02.JPG', alt: '' },
  },
  {
    name: 'Aaron Meyerhofer',
    instrument: 'Bass, Rhythm Guitar',
    description: '[ADD SHORT PERSONAL DESCRIPTION]',
    photo: { src: 'images/members/member-03.JPG', alt: '' },
  },
  {
    name: 'Owen Korb',
    instrument: 'Drums',
    description: '[ADD SHORT PERSONAL DESCRIPTION]',
    photo: { src: 'images/members/member-04.JPG', alt: '' },
  },
]

/* ---------------------------------- MUSIC --------------------------------- */
// The EP. Everything here stays hidden until the release date below.
// Credits shared by every song. Each song passes in its own writers.
const songCredits = (writers) => [
  { role: 'Written by', name: writers },
  { role: 'Produced by', name: 'Joseph Meyerhofer' },
  { role: 'Recorded by', name: 'Joseph Meyerhofer' },
  { role: 'Vocals', name: 'Alexander Buhl' },
  { role: 'Guitar', name: 'Joseph Meyerhofer' },
  { role: 'Bass', name: 'Aaron Meyerhofer' },
  { role: 'Drums', name: 'Owen Korb' },
  { role: 'Mixed by', name: 'Joseph Meyerhofer' },
  { role: 'Mastered by', name: 'Joseph Meyerhofer' },
]

export const release = {
  title: 'Selene',
  date: '2026-12-07',            // 'YYYY-MM-DD'. The Music page appears on this day.
  type: 'EP',
  cover: 'images/photos/SeleneEPCover.png',
  coverAlt: '',
  // Genre tags shown under the title.
  genres: ['Alternative', 'Dream Pop', 'Dream Rock', 'Indie Rock', 'Indie', 'Alternative Rock', 'Alt Rock'],
  // A few sentences about the EP. One string per paragraph.
  about: ['Selene (EP) tells the story of the relationship between the narrator and Selene. It begins with the narrator\'s naive desire, which, although reciprocated, is eventually washed away by the dreams that are pulling them apart. However, the love they felt is still present, suggesting they may find each other again in the future.'],

  // Paste a YouTube or YouTube Music link: a single video (…watch?v=…)
  // or the whole EP as a playlist (…playlist?list=…). Both work.
  youtube: 'https://www.youtube.com/playlist?list=PLURmzhsV1zbQ',

  // Streaming buttons. Unfilled ones are hidden.
  links: [
    { label: 'Spotify', url: '[ADD SPOTIFY LINK]' },
    { label: 'Apple Music', url: '[ADD APPLE MUSIC LINK]' },
    { label: 'Bandcamp', url: '[ADD BANDCAMP LINK]' },
    { label: 'YouTube Music', url: '[ADD YOUTUBE MUSIC LINK]' },
  ],

  // Lyrics: paste them between the backticks ` `. Line breaks are kept,
  // so leave a blank line between verses. (If a lyric contains a backtick, write \` instead.)
  tracks: [
    {
      title: 'Selene', length: '4:18', youtube: 'https://youtu.be/QzPJU7q3m7E',
      credits: songCredits('Joseph Meyerhofer, Alexander Buhl'),
    },
    {
      title: 'Sandcastles (Wait)', length: '3:12', youtube: 'https://youtu.be/hWDg984gwWc',
      credits: songCredits('Joseph Meyerhofer, Alexander Buhl, Aaron Meyerhofer'),
    },
    {
      title: 'Midnight Line', length: '3:20', youtube: 'https://youtu.be/L7-mgBUq0EU',
      credits: songCredits('Joseph Meyerhofer, Alexander Buhl'),
    },
    {
      title: 'See You More', length: '4:10', youtube: 'https://youtu.be/oA58FHqGUpw',
      credits: songCredits('Joseph Meyerhofer, Alexander Buhl'),
    },
  ],

  // Album credits, in this order.
  credits: [
    { role: 'Songwriters', name: 'Joseph Meyerhofer, Alexander Buhl, Aaron Meyerhofer, Owen Korb' },
    { role: 'Produced by', name: 'Joseph Meyerhofer' },
    { role: 'Recorded by', name: 'Joseph Meyerhofer' },
    { role: 'Vocals', name: 'Alexander Buhl' },
    { role: 'Guitar', name: 'Joseph Meyerhofer' },
    { role: 'Bass', name: 'Aaron Meyerhofer' },
    { role: 'Drums', name: 'Owen Korb' },
    { role: 'Mixed by', name: 'Joseph Meyerhofer' },
    { role: 'Mastered by', name: 'Joseph Meyerhofer' },
    { role: 'Cover Artwork', name: 'Alexander Buhl, Joseph Meyerhofer' },
    { role: 'Graphic Design', name: 'Alexander Buhl' },
  ],

  // Shown under the album credits and under each song's credits.
  copyright: '© 2026 Patron of the Moon. All rights reserved.',
}

/* --------------------------------- PHOTOS --------------------------------- */
// The tags shown at the top of the Photos page, in this order.
// Tags with no photos are hidden.
export const photoCategories = [
  { id: 'live', title: 'Live' },
  { id: 'rehearsal', title: 'Rehearsal' },
  { id: 'portraits', title: 'Portraits' },
  { id: 'other', title: 'Aesthetic' },
]

// Every photo on the Photos page, in the order shown.
// The mosaic makes positions 1, 9 wide, 4, 12 tall and 6, 14 large,
// so the order below puts group shots wide, portraits tall and aesthetic shots large.
export const photos = [
  { id: 'group-01', category: 'portraits', src: 'images/photos/group-01.JPG', alt: '', caption: '' },
  { id: 'rehearsal-01', category: 'rehearsal', src: 'images/photos/rehearsal-01.JPG', alt: '', caption: '' },
  { id: 'aesthetic-01', category: 'other', src: 'images/photos/aesthetic-01.JPG', alt: '', caption: '' },
  { id: 'portrait-01', category: 'portraits', src: 'images/photos/portrait-01.JPG', alt: '', caption: '' ,feature: false },
  { id: 'aesthetic-02', category: 'other', src: 'images/photos/aesthetic-02.JPG', alt: '', caption: '' },
  { id: 'rehearsal-02', category: 'rehearsal', src: 'images/photos/rehearsal-02.JPG', alt: '', caption: '' },
  { id: 'group-02', category: 'portraits', src: 'images/photos/group-02.JPG', alt: '', caption: '' },
  { id: 'portrait-02', category: 'portraits', src: 'images/photos/portrait-02.JPG', alt: '', caption: '' ,feature: false },
  { id: 'rehearsal-03', category: 'rehearsal', src: 'images/photos/rehearsal-03.JPG', alt: '', caption: '' },
  { id: 'aesthetic-03', category: 'other', src: 'images/photos/aesthetic-03.JPG', alt: '', caption: '' },
  { id: 'portrait-03', category: 'portraits', src: 'images/photos/portrait-03.JPG', alt: '', caption: '' ,feature: false },
  { id: 'aesthetic-04', category: 'other', src: 'images/photos/aesthetic-04.JPG', alt: '', caption: '' },
  { id: 'group-04', category: 'portraits', src: 'images/photos/group-04.JPG', alt: '', caption: '' },
  { id: 'portrait-04', category: 'portraits', src: 'images/photos/portrait-04.JPG', alt: '', caption: '' ,feature: false },
  { id: 'group-03', category: 'portraits', src: 'images/photos/group-03.JPG', alt: '', caption: '' },
  { id: 'aesthetic-05', category: 'other', src: 'images/photos/aesthetic-05.JPG', alt: '', caption: '' },
  { id: 'aesthetic-06', category: 'other', src: 'images/photos/aesthetic-06.JPG', alt: '', caption: '' },
  { id: 'band', category: 'portraits', src: 'images/photos/band.JPG', alt: '', caption: '' },

  // Slots for upcoming photos (hidden on the live site until filled in)
  
  { id: 'live-01', category: 'live', src: '[ADD PHOTO — images/photos/live-01.JPG]', alt: '', caption: '' },
  { id: 'live-02', category: 'live', src: '[ADD PHOTO — images/photos/live-02.JPG]', alt: '', caption: '' },
]

/* ---------------------------------- SHOWS --------------------------------- */

// Copy a block to add a show. Past dates move to "Past" automatically.
// Unfilled fields are hidden on the live site.
export const shows = [
  {
    id: 'first-show', // unique, no spaces
    tag: 'Next Show', // small label, or ''
    name: 'Young Artist Showcase',
    date: '2027-01-16', // format: 'YYYY-MM-DD', e.g. '2026-12-12'
    time: 'Doors 5:30pm', // e.g. 'Doors 8pm'
    venue: 'B-Side Indie Music Cafe',
    location: 'St. Cloud, MN',
    support: ['6 Second Rule, Martialarts, Envy4Me, TinSkin'], // list of other bands on the bill
    tickets: 'Tickets are $10', // e.g. '$10 advance / $12 door'
    ticketUrl: 'https://linktr.ee/project37.mn?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAcGRvZgJzcnRjBmFwcF9pZA85MzY2MTk3NDMzOTI0NTkAAaf3qNJBZfj_6Yhm0C58yEz8HHdIzPJGP0cmve7l4HkoNWkdBgpJSLyzXyLWBg_aem_IvnBH5iOiMqwfWgNX6RcUQ',
    artwork: { src: 'images/photos/BsideShow.jpg', alt: '', ratio: '4/5' },
    details: 'All ages friendly and sober for non-profit coffee shop',
  },
  {
    id: 'battle-of-the-bands', // unique, no spaces
    tag: '', // small label, or ''
    name: 'Battle of the Bands',
    date: '2027-02-05', // format: 'YYYY-MM-DD', e.g. '2026-12-12'
    time: '7pm', // e.g. 'Doors 8pm'
    venue: 'The Whole, Coffman Memorial Union',
    location: 'Minneapolis, MN',
    support: ['[ADD SUPPORTING BAND]'], // list of other bands on the bill
    tickets: '[ADD TICKET INFO]', // e.g. '$10 advance / $12 door'
    ticketUrl: '[ADD TICKET URL]',
    artwork: { src: '[ADD VENUE ARTWORK — images/shows/first-show.jpg]', alt: '', ratio: '4/5' },
    details: '[ADD DETAILS — age restrictions, accessibility, etc.]',
  },
]

/* --------------------------------- CONTACT -------------------------------- */
// Photo under the email address. Any image path in /public. Leave src '' to show nothing.
export const contact = {
  image: { src: 'images/photos/rehearsal-02.JPG', alt: '', ratio: '3/2' },
}