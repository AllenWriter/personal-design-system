import type { ArticleSection, FaqItem, Quote } from "@astrafoundry/fx";

/** Sample copy for demos and the canvas. Written for this site; the quotes are placeholders, not real reviews. */
export const QUOTES: Quote[] = [
  { quote: "Stocks, forex and crypto on one board, and my notes sit right beside the charts they're about.", name: "Sample reader", title: "Long-term investor" },
  { quote: "The fifteen-minute delay stopped mattering the day I started reviewing instead of reacting.", name: "Sample reader", title: "Options learner" },
  { quote: "I rewrote my NVDA thesis three times. The history of each rewrite taught me more than the price did.", name: "Sample reader", title: "Analyst" },
  { quote: "Option cards made theta click. I dragged the date and watched the premium melt.", name: "Sample reader", title: "Student" },
];

export const FAQ: FaqItem[] = [
  { q: "Why is stock data fifteen minutes late?", a: "Real-time exchange licences are expensive. Money New is for learning and review, where a short delay changes nothing, so the saving goes into the product." },
  { q: "Is Money New free?", a: "The board, notes and options lessons are free during the beta. A Pro plan with feeds, video reviews and AI analysis is planned." },
  { q: "Can I day-trade with it?", a: "No. It is built for thinking about markets, not for reacting to every tick." },
  { q: "How do I start?", a: "Open the free trial, add a few symbols to a board and write your first note about one of them." },
];

export const ARTICLE: ArticleSection[] = [
  { id: "board", title: "A board, not a feed", body: [
    "Most market apps are feeds: the newest number wins and yesterday's thinking scrolls away. Money New began as a board, a canvas where charts stay where you put them and notes stay beside the chart that prompted them.",
    "A board has a memory. When you come back a week later the layout is a record of what you were watching and why.",
  ] },
  { id: "notes", title: "Notes that keep their history", body: [
    "Every note keeps each rewrite. Record a thesis, review it when the price moves, refine it. The third version is usually the honest one.",
    "Reading the history of a note is the fastest way to find the moment your reasoning changed, and whether the market or your mood changed it.",
  ] },
  { id: "delay", title: "Why the delay is fine", body: [
    "Quotes arrive fifteen minutes late. For a tool made for review rather than reflexes, that delay costs almost nothing and saves an exchange licence that would cost more than the rest of the product.",
    "It also removes a temptation. You cannot chase a tick you cannot see.",
  ] },
  { id: "options", title: "Options, drawn", body: [
    "Option cards draw the profit curve of a position and let you drag the strike, the date and the volatility. Theta stops being a Greek letter and becomes a curve that sags as the days go by.",
    "The cards are the start of the Pro plan, alongside feeds, video reviews and AI analysis of a symbol.",
  ] },
  { id: "next", title: "What comes next", body: [
    "A community where boards can be shared, read and argued with. The aim is not more signals; it is better reasons.",
  ] },
];
