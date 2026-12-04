export const site = {
  name: 'Zyyo',
  loaderName: 'Zyyo',
  title: 'Zyyo — notes on code, design and ordinary days',
  description:
    "A personal site about code, design, and the little things in life. A place to write slowly.",
  author: 'Zyyo',
  url: 'https://ariza-blog.vercel.app',
  locale: 'en',
  avatar: '/avatar.svg',
  hero: {
    greeting: "Hi, I'm",
    name: 'Zyyo.',
    intro:
      'I build slowly — notes on code and design, sketches of daily life, and small tools that make ordinary days smoother. I have kept a blog since 2020. Outside the screen, I run, sketch, and photograph what catches my eye.',
  },
  quote: {
    text: "Good tools are quiet. When you're done with them, they step away.",
    source: 'Broken thoughts',
  },
  reading: {
    title: 'The Design of Everyday Things',
    author: 'Don Norman',
    note: 'Re-reading this slowly. Good design explains itself.',
  },
  music: {
    title: 'Listen to some music',
    artist: 'Late night loop',
  },
};

export const navItems = [
  { label: 'Home', href: '/', icon: 'home' },
  { label: 'Blog', href: '/blog', icon: 'book' },
  { label: 'Photos', href: '/photos', icon: 'camera' },
  { label: 'Notes', href: '/notes', icon: 'pen' },
  { label: 'Links', href: '/links', icon: 'link' },
  { label: 'About', href: '/about', icon: 'user' },
] as const;

export const skills = [
  'TypeScript', 'React', 'Astro', 'Tailwind', 'Node.js', 'Git',
  'Docker', 'REST', 'Figma', 'Typography', 'Color', 'Terminal',
  'Writing', 'Running',
] as const;

export const socials = [
  { label: 'GitHub', href: 'https://github.com', icon: 'github' },
  { label: 'Email', href: 'mailto:hello@example.com', icon: 'mail' },
  { label: 'RSS', href: '/rss.xml', icon: 'rss' },
] as const;

export const photos = [
  { src: '/photos/photo-1.svg', alt: 'Quiet morning light' },
  { src: '/photos/photo-2.svg', alt: 'A slow running route' },
  { src: '/photos/photo-3.svg', alt: 'Sketchbook details' },
  { src: '/photos/photo-4.svg', alt: 'City after rain' },
  { src: '/photos/photo-5.svg', alt: 'Coffee and a notebook' },
  { src: '/photos/photo-6.svg', alt: 'Window and plants' },
] as const;

export const quickNotes = [
  {
    date: '2026-11-28',
    text: 'A tool should feel obvious the second time you use it. The first time it only needs to feel possible.',
  },
  {
    date: '2026-11-19',
    text: 'Writing is a slower form of debugging: you find the wrong assumption by trying to say it clearly.',
  },
  {
    date: '2026-11-03',
    text: 'Running taught me that finishing is a skill, separate from starting.',
  },
] as const;

export const linkList = [
  {
    name: 'Astro',
    url: 'https://astro.build',
    desc: 'The static site generator this blog is built with.',
    tag: 'Tool',
  },
  {
    name: 'Tailwind CSS',
    url: 'https://tailwindcss.com',
    desc: 'Utility-first CSS framework used for the visual system.',
    tag: 'Design',
  },
  {
    name: 'MDN Web Docs',
    url: 'https://developer.mozilla.org',
    desc: 'The reference I keep open more than any other tab.',
    tag: 'Reference',
  },
  {
    name: 'Are.na',
    url: 'https://www.are.na',
    desc: 'A quiet place to collect visual references for design work.',
    tag: 'Inspiration',
  },
] as const;
