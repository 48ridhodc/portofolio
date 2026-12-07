"use client";
import { useEffect, useState } from "react";

function useMedia(query: string) {
  const [m, setM] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    setM(mq.matches);
    const on = () => setM(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return m;
}
/** true when the user has NOT asked for reduced motion (resolved after mount → no hydration mismatch). */
export const useMotionOk = () => !useMedia("(prefers-reduced-motion: reduce)");
export const useIsDesktop = () => useMedia("(min-width: 1024px) and (hover: hover)");
export const useIsSmall = () => useMedia("(max-width: 639px)");
