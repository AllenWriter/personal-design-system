export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  tag: string;
  author: string;
  date: string;
  minutes: number;
}

/** Sample posts for the blog blocks. Written for the demos; replace with your own. */
export const SAMPLE_POSTS: Post[] = [
  { slug: "vibe-coding-a-stock-tool", title: "Building a stock tool by vibe coding", excerpt: "How a canvas of charts, notes and an AI reviewer became Money New in six weeks.", tag: "Product", author: "Mira Chen", date: "Nov 16", minutes: 17 },
  { slug: "delayed-data", title: "Why fifteen minutes late is fine", excerpt: "Delayed quotes cost almost nothing and suit a tool made for review, not reflexes.", tag: "Markets", author: "Mira Chen", date: "Nov 12", minutes: 6 },
  { slug: "notes-that-compound", title: "Notes that compound", excerpt: "Record, review, refine: a thesis is worth more on its third rewrite than its first.", tag: "Practice", author: "Lin Q.", date: "Nov 8", minutes: 9 },
  { slug: "options-greeks-by-picture", title: "The Greeks, drawn instead of derived", excerpt: "Delta, gamma and theta as shapes you can drag, before any formula.", tag: "Learning", author: "Ava Ren", date: "Nov 2", minutes: 12 },
  { slug: "a-flat-chrome", title: "Flat chrome, raised layers", excerpt: "The one material rule behind every screen in the app.", tag: "Design", author: "Theo Park", date: "Oct 28", minutes: 5 },
  { slug: "buffett-template", title: "Reading Berkshire's 13F in a weekend", excerpt: "A template that turns a filing into positions, weights and changes.", tag: "Markets", author: "Lin Q.", date: "Oct 21", minutes: 8 },
  { slug: "dark-mode-charts", title: "Charts that survive dark mode", excerpt: "Up green and down red, without either one shouting at night.", tag: "Design", author: "Theo Park", date: "Oct 14", minutes: 7 },
];
