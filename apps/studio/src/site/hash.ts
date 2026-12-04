import { useEffect, useState } from "react";

/** The page's view lives in a plain #name: "canvas" is the canvas, anything else is the docs. */
export function useHash() {
  const read = () => decodeURIComponent(location.hash.slice(1));
  const [hash, setHash] = useState(read);
  useEffect(() => {
    const on = () => setHash(read());
    addEventListener("hashchange", on);
    return () => removeEventListener("hashchange", on);
  }, []);
  return hash;
}

export function go(name: string) {
  if (location.hash.slice(1) === name) return;
  location.hash = name;
}
