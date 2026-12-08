import { useEffect, useRef } from "react";

/**
 * Small delivery-loop Lottie overlaid on the landing hero. lottie-web is
 * dynamic-imported so it stays out of the initial bundle; under
 * reduced-motion (or if the animation fails to load) a static icon is shown.
 */
export function HeroLottie() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let animation: { destroy: () => void } | undefined;
    let cancelled = false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    void (async () => {
      try {
        const lottie = (await import("lottie-web")).default;
        if (cancelled || !ref.current) return;
        animation = lottie.loadAnimation({
          container: ref.current,
          renderer: "svg",
          loop: true,
          autoplay: true,
          path: "/lottie/delivery-loop.json",
        });
      } catch {
        // Static fallback icon remains visible.
      }
    })();
    return () => {
      cancelled = true;
      animation?.destroy();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-6 start-6 z-10 hidden h-24 w-24 items-center justify-center rounded-2xl border border-outline-variant bg-surface-container-lowest/90 shadow-md backdrop-blur-sm sm:flex"
    >
      <span className="material-symbols-outlined absolute text-primary">local_shipping</span>
      <div ref={ref} className="relative z-10 h-20 w-20" />
    </div>
  );
}
