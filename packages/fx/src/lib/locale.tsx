import { createContext, useContext, type ReactNode } from "react";

export type FxLocale = "en" | "zh";

const EN = {
  minRead: (n: number) => `${n} min read`,
  featured: "Featured",
  everyPost: "Every post",
  all: "All",
  searchReleases: "Search releases",
  noMatch: (q: string) => `No release matches “${q}”.`,
  kind: { New: "New", Improved: "Improved", Fixed: "Fixed" } as Record<"New" | "Improved" | "Fixed", string>,
  watchlist: "Watchlist",
  sortChange: "Sort: change",
  sortAZ: "Sort: A–Z",
  news: "News",
  sampleHeadlines: "Sample headlines",
  minAgo: (n: number) => `${n} min ago`,
  headlines: [
    "Chipmakers extend gains as data-centre orders climb",
    "Fed minutes point to a slower path for cuts",
    "EV makers trim prices again ahead of the quarter's end",
    "Cloud spending guides higher across the big three",
    "Oil slips as inventories build for a third week",
    "Treasury yields steady before the jobs report",
  ],
  newBoard: "New board",
  boardPlaceholder: "Board name, then Enter",
  collapse: "Collapse",
  expand: "Expand",
  remove: (name: string) => `Delete ${name}`,
  contents: "Contents",
  masthead: "Money New Journal",
  issue: (n: string) => `No. ${n}`,
};
export type FxText = typeof EN;

const ZH: FxText = {
  minRead: (n) => `${n} 分钟阅读`,
  featured: "精选",
  everyPost: "全部文章",
  all: "全部",
  searchReleases: "搜索版本",
  noMatch: (q) => `没有与“${q}”匹配的版本。`,
  kind: { New: "新功能", Improved: "改进", Fixed: "修复" },
  watchlist: "自选股",
  sortChange: "排序：涨跌",
  sortAZ: "排序：代码",
  news: "新闻",
  sampleHeadlines: "示例标题",
  minAgo: (n) => `${n} 分钟前`,
  headlines: [
    "数据中心订单攀升，芯片股延续涨势",
    "美联储会议纪要暗示降息步伐放缓",
    "季末前电动车厂商再度下调售价",
    "三大云厂商上调资本开支指引",
    "原油库存连续三周增加，油价走低",
    "非农数据公布前美债收益率持稳",
  ],
  newBoard: "新建画布",
  boardPlaceholder: "输入画布名称后回车",
  collapse: "收起",
  expand: "展开",
  remove: (name) => `删除 ${name}`,
  contents: "目录",
  masthead: "Money New 期刊",
  issue: (n) => `第 ${n} 期`,
};

const Ctx = createContext<FxLocale>("en");

/** Sets the language of the words components draw themselves (labels, placeholders, dates). */
export function FxLocaleProvider({ value, children }: { value: FxLocale; children: ReactNode }) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export function useFxText(): FxText {
  return useContext(Ctx) === "zh" ? ZH : EN;
}
