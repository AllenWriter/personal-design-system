import type { Metadata } from "next";

export const metadata: Metadata = { title: "Sunbeam" };

/**
 * A static site has no middleware: the root sends the reader to Chinese.
 * The host's _redirects does this before any HTML loads; where it doesn't,
 * this page replaces itself before its first paint, keeping any query and
 * hash, so the reader never sees it. It loads no styles to wait on.
 */
const redirect = `location.replace("/zh/"+location.search+location.hash)`;

export default function Root() {
  return (
    <html lang="zh-CN">
      <head>
        <script dangerouslySetInnerHTML={{ __html: redirect }} />
        <noscript>
          <meta httpEquiv="refresh" content="0; url=/zh/" />
        </noscript>
        <link rel="canonical" href="/zh/" />
      </head>
      <body>
        <noscript>
          <a href="/zh/">Sunbeam</a>
        </noscript>
      </body>
    </html>
  );
}
