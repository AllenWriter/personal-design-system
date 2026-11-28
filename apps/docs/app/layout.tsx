import type { ReactNode } from "react";

/**
 * The language layouts below render <html> and load the styles; the root
 * page is only a redirect and must not wait on them.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
