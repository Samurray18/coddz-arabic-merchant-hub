import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/hooks/use-language";
import { formatDA, type Lang3 } from "@/lib/coddz";

/**
 * Counts toward `value` with an ease-out animation (700ms). Falls back to the
 * final value instantly under reduced-motion or on the first paint in tests
 * where requestAnimationFrame is unavailable.
 */
export function AnimatedNumber({
  value,
  format = "plain",
}: {
  value: number;
  format?: "money" | "percent1" | "percent0" | "plain";
}) {
  const { lang } = useLanguage();
  const l = (lang as Lang3) || "ar";
  const [display, setDisplay] = useState(value);
  const previousRef = useRef(value);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const from = previousRef.current;
    const to = value;
    previousRef.current = value;
    if (from === to) {
      setDisplay(to);
      return;
    }
    if (
      typeof window === "undefined" ||
      typeof window.requestAnimationFrame !== "function" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDisplay(to);
      return;
    }
    const duration = 700;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(from + (to - from) * eased);
      if (t < 1) rafRef.current = window.requestAnimationFrame(tick);
    };
    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, [value]);

  if (format === "money")
    return <bdi dir={l === "ar" ? "rtl" : "ltr"}>{formatDA(Math.round(display), l)}</bdi>;
  if (format === "percent1") return <bdi dir="ltr">{display.toFixed(1)}%</bdi>;
  if (format === "percent0") return <bdi dir="ltr">{Math.round(display)}%</bdi>;
  return <>{Math.round(display)}</>;
}
