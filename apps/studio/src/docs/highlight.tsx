const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const TOKEN = /(\/\/[^\n]*)|("[^"\n]*"|'[^'\n]*'|`[^`]*`)|\b(import|from|export|const|return|function|true|false)\b|(<\/?)([A-Z][\w.]*)/g;

/** A small one-pass highlighter for the usage snippets: comments, strings, keywords and JSX tags. */
export function highlight(code: string) {
  let out = "";
  let last = 0;
  for (const m of code.matchAll(TOKEN)) {
    out += esc(code.slice(last, m.index));
    if (m[1]) out += `<span class="c">${esc(m[1])}</span>`;
    else if (m[2]) out += `<span class="s">${esc(m[2])}</span>`;
    else if (m[3]) out += `<span class="k">${m[3]}</span>`;
    else out += `${esc(m[4]!)}<span class="t">${m[5]}</span>`;
    last = m.index! + m[0].length;
  }
  return out + esc(code.slice(last));
}
