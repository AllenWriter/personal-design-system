import { SAMPLE_BOARD, SAMPLE_POSTS, SAMPLE_RELEASES, type ArticleSection, type BoardConfig, type FaqItem, type Post, type Quote, type Release } from "@astrafoundry/fx";
import type { Lang } from "./i18n.js";

/** Sample copy for demos and the canvas, in both languages. Quotes are placeholders, not real reviews. */
const EN = {
  quotes: [
    { quote: "Stocks, forex and crypto on one board, and my notes sit right beside the charts they're about.", name: "Sample reader", title: "Long-term investor" },
    { quote: "The fifteen-minute delay stopped mattering the day I started reviewing instead of reacting.", name: "Sample reader", title: "Options learner" },
    { quote: "I rewrote my NVDA thesis three times. The history of each rewrite taught me more than the price did.", name: "Sample reader", title: "Analyst" },
    { quote: "Option cards made theta click. I dragged the date and watched the premium melt.", name: "Sample reader", title: "Student" },
  ] as Quote[],
  faq: [
    { q: "Why is stock data fifteen minutes late?", a: "Real-time exchange licences are expensive. Money New is for learning and review, where a short delay changes nothing, so the saving goes into the product." },
    { q: "Is Money New free?", a: "The board, notes and options lessons are free during the beta. A Pro plan with feeds, video reviews and AI analysis is planned." },
    { q: "Can I day-trade with it?", a: "No. It is built for thinking about markets, not for reacting to every tick." },
    { q: "How do I start?", a: "Open the free trial, add a few symbols to a board and write your first note about one of them." },
  ] as FaqItem[],
  article: [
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
    { id: "next", title: "What comes next", body: ["A community where boards can be shared, read and argued with. The aim is not more signals; it is better reasons."] },
  ] as ArticleSection[],
  posts: SAMPLE_POSTS,
  releases: SAMPLE_RELEASES,
  board: SAMPLE_BOARD,
  boards: [{ id: "b-tech", name: "Tech watch" }, { id: "b-div", name: "Dividend income" }, { id: "b-ev", name: "EV supply chain" }, { id: "b-macro", name: "Macro & rates" }],
};

const ZH: typeof EN = {
  quotes: [
    { quote: "股票、外汇和加密货币在同一块画布上，我的笔记就放在它所评论的图表旁边。", name: "示例读者", title: "长期投资者" },
    { quote: "从我开始复盘而不是盯盘的那天起，十五分钟的延迟就不再重要了。", name: "示例读者", title: "期权学习者" },
    { quote: "我把 NVDA 的投资逻辑改写了三次。每一次改写留下的记录，比价格本身教会我更多。", name: "示例读者", title: "分析师" },
    { quote: "期权卡片让我一下子理解了 theta：拖动日期，就能看着权利金一点点融化。", name: "示例读者", title: "学生" },
  ],
  faq: [
    { q: "为什么股票数据延迟十五分钟？", a: "交易所的实时行情授权非常昂贵。Money New 面向学习与复盘，短暂的延迟不影响使用，省下的成本都投入到产品里。" },
    { q: "Money New 免费吗？", a: "测试期间，画布、笔记和期权课程都免费。之后会推出包含资讯订阅、视频复盘和 AI 分析的 Pro 计划。" },
    { q: "可以用来做日内交易吗？", a: "不适合。它是用来思考市场的，而不是对每一次跳动做出反应。" },
    { q: "怎么开始？", a: "开通免费试用，在画布上添加几个股票，再为其中一个写下你的第一条笔记。" },
  ],
  article: [
    { id: "board", title: "是画布，不是信息流", body: [
      "大多数行情应用都是信息流：最新的数字永远排在最前，昨天的思考随之滚走。Money New 一开始就是一块画布，图表留在你放置的位置，笔记留在引发它的图表旁边。",
      "画布是有记忆的。一周后再回来，布局本身就记录了你当时在关注什么、为什么关注。",
    ] },
    { id: "notes", title: "保留历史的笔记", body: [
      "每条笔记都会保留每一次改写。记录逻辑，价格变动时复盘，再修正。第三版通常才是最诚实的那一版。",
      "回看一条笔记的历史，是找到你判断转变那一刻最快的方式，也能看清改变它的是市场还是情绪。",
    ] },
    { id: "delay", title: "为什么延迟没关系", body: [
      "行情延迟十五分钟到达。对一个为复盘而非反应而设计的工具来说，这点延迟几乎没有代价，却省下了比整个产品还贵的交易所授权费。",
      "它还消除了一种诱惑：看不见的跳动，你就不会去追。",
    ] },
    { id: "options", title: "画出来的期权", body: [
      "期权卡片会画出一个仓位的盈亏曲线，你可以拖动行权价、到期日和波动率。Theta 不再是一个希腊字母，而是一条随时间慢慢下垂的曲线。",
      "这些卡片是 Pro 计划的开端，与资讯订阅、视频复盘和个股 AI 分析一起推出。",
    ] },
    { id: "next", title: "接下来", body: ["一个可以分享、阅读、争论画布的社区。目标不是更多信号，而是更好的理由。"] },
  ],
  posts: [
    { slug: "vibe-coding-a-stock-tool", title: "用 Vibe Coding 做一个股票工具", excerpt: "一块由图表、笔记和 AI 复盘组成的画布，如何在六周内变成 Money New。", tag: "产品", author: "Mira Chen", date: "11月16日", minutes: 17 },
    { slug: "delayed-data", title: "为什么晚十五分钟也没关系", excerpt: "延迟行情几乎不花钱，正适合一个为复盘而非反射设计的工具。", tag: "市场", author: "Mira Chen", date: "11月12日", minutes: 6 },
    { slug: "notes-that-compound", title: "会复利的笔记", excerpt: "记录、复盘、修正：一条逻辑改写到第三遍，价值远超第一遍。", tag: "方法", author: "Lin Q.", date: "11月8日", minutes: 9 },
    { slug: "options-greeks-by-picture", title: "画出来的希腊字母", excerpt: "先把 Delta、Gamma、Theta 变成可以拖动的形状，再谈公式。", tag: "学习", author: "Ava Ren", date: "11月2日", minutes: 12 },
    { slug: "a-flat-chrome", title: "扁平外壳，凸起图层", excerpt: "支撑应用里每一个界面的那条材质规则。", tag: "设计", author: "Theo Park", date: "10月28日", minutes: 5 },
    { slug: "buffett-template", title: "一个周末读懂伯克希尔的 13F", excerpt: "把一份持仓报告变成仓位、权重与变化的模板。", tag: "市场", author: "Lin Q.", date: "10月21日", minutes: 8 },
    { slug: "dark-mode-charts", title: "经得起深色模式的图表", excerpt: "涨绿跌红，夜里也不刺眼。", tag: "设计", author: "Theo Park", date: "10月14日", minutes: 7 },
  ] as Post[],
  releases: [
    { version: "0.9.0", date: "12月1日", kind: "New", title: "期权卡片", notes: ["拖动行权价，盈亏曲线实时重绘。", "时间衰减以动画方式回放。"] },
    { version: "0.8.2", date: "11月24日", kind: "Improved", title: "更快的画布", notes: ["屏幕外的图表停止绘制。", "大画布上平移缩放保持 120 帧。"] },
    { version: "0.8.1", date: "11月20日", kind: "Fixed", title: "深色模式 K 线", notes: ["下跌 K 线在夜间保持红色。", "十字光标读数不再被裁切。"] },
    { version: "0.8.0", date: "11月16日", kind: "New", title: "画布上的笔记", notes: ["把笔记钉在任意图表上。", "笔记保留每一次改写的历史。"] },
    { version: "0.7.0", date: "11月8日", kind: "New", title: "公开测试", notes: ["股票、外汇、加密货币在同一块画布上。", "行情延迟十五分钟。"] },
  ] as Release[],
  board: {
    ...SAMPLE_BOARD,
    metadata: { ...SAMPLE_BOARD.metadata, name: "科技观察", description: "股票监控面板" },
    components: SAMPLE_BOARD.components.map((c) =>
      c.type === "text_widget" ? { ...c, config: { ...c.config, content: "NVDA 市销率超过 30 倍时减仓，回撤 20% 时加仓。" } } : c,
    ),
  } as BoardConfig,
  boards: [{ id: "b-tech", name: "科技观察" }, { id: "b-div", name: "红利收益" }, { id: "b-ev", name: "电动车产业链" }, { id: "b-macro", name: "宏观与利率" }],
};

export const content = (lang: Lang) => (lang === "zh" ? ZH : EN);
