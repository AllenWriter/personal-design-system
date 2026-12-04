import { FxLocaleProvider } from "@astrafoundry/fx";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "zh";
/** A string in both languages: [English, 中文]. */
export type L = readonly [string, string];
export type T = (en: string, zh: string) => string;

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: T; pick: (l: L) => string }>({
  lang: "en", setLang: () => {}, t: (en) => en, pick: (l) => l[0],
});

function initial(): Lang {
  try {
    const saved = localStorage.getItem("jds-lang");
    if (saved === "en" || saved === "zh") return saved;
  } catch {}
  return navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, set] = useState<Lang>(initial);
  useEffect(() => { document.documentElement.lang = lang === "zh" ? "zh-CN" : "en"; }, [lang]);
  const setLang = useCallback((l: Lang) => { set(l); try { localStorage.setItem("jds-lang", l); } catch {} }, []);
  const t = useCallback<T>((en, zh) => (lang === "zh" ? zh : en), [lang]);
  const pick = useCallback((l: L) => (lang === "zh" ? l[1] : l[0]), [lang]);
  return (
    <Ctx.Provider value={{ lang, setLang, t, pick }}>
      <FxLocaleProvider value={lang}>{children}</FxLocaleProvider>
    </Ctx.Provider>
  );
}

export const useLang = () => useContext(Ctx);

export function LangButton() {
  const { lang, setLang } = useLang();
  return (
    <button
      onClick={() => setLang(lang === "zh" ? "en" : "zh")}
      aria-label={lang === "zh" ? "Switch to English" : "切换到中文"}
      className="h-9 whitespace-nowrap rounded-full px-2 text-sm sm:h-10 sm:px-3 text-muted-foreground outline-none hover:bg-flat-face-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
    >
      {lang === "zh" ? "EN" : "中文"}
    </button>
  );
}
