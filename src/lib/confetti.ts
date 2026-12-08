/** Small brand-coloured celebration burst. Dynamically imports canvas-confetti
 *  so it never ships in the initial bundle; respects reduced-motion. */
export async function fireSuccessConfetti(): Promise<void> {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const confetti = (await import("canvas-confetti")).default;
  confetti({
    particleCount: 70,
    spread: 65,
    startVelocity: 32,
    origin: { y: 0.35 },
    colors: ["#2c6e49", "#52b788", "#bfffda", "#e8a33d"],
    disableForReducedMotion: true,
  });
}
