import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { BrandMark } from "@/components/brand-logo";

export const Route = createFileRoute("/loading")({
  component: LoadingScreen,
  head: () => ({ meta: [{ title: "Loading — COD YOU" }] }),
});

const CARD_IMAGES = [
  "https://lh3.googleusercontent.com/aida/ALJJyrCBmG3SPJe4rLDd6yg1O6U0Gk4eB71BTKvxY6tZhRp-gQLt4xihPrPyKUzciJpO8OKcW-Oj0yx5NZOiDqU713oqX6RhR_zjmLEqaPCxLHXUL_O7dTSd2nZgum7xDWTBPf346b0QBlMdH50Wf3SCTX9FFz7XctvwD_9OjH2GWcSeI0tTnG49IaCnzWcOLJNc681uRCZw3Lx60dlcR9pqbVY0NtygH8czY0If8qyIU4l66vZbyBRMnyssISbXrX1C",
  "https://lh3.googleusercontent.com/aida/ALJJyrDODd0J1Je0-53LYyszYGq3hptJNMw-D6TqoOcsjiNw2j4ft7K4WpPBeeefdI601WDMIxk_1Xq18Dq4epTKg2mqsGu4oGNFN7_1oNgoQDhmLEGgLSHZz73rxBBGq6OGv6rJ2tBF0SOHsWfc7BqKLLzSVw9PHk0b8uEtmBROMDbuqIrY-Yt0_nkr4vx7pXh4tYcggcTAh4drEua_Pi8x-VYQWQ7mR03GSHlr43J2p5yexq0p8y6pKFGY4YAqUkX-Kg",
  "https://lh3.googleusercontent.com/aida/ALJJyrCh0INWfF8Z-FJ4FW1YkcQD9ZN7zoNZ56ZgJoLIWl5PMOoN9zkdR0Vx_wdGmoLxrjPu_S3rGMRKSoY0DkrR-8k2W9buoMaiwsUp-irsAve0HVmy7hyUlTmQKvfg8xO5-_yNmtIrXfz644j7NhacKelFv8uVgV7b9O-J3nNKuBggOV0nAo46jufNiU4pr8pJM1CV3LBdeaCuZtrGUqvtCpGxE3Fol80edZ28ibaNwtPBEUmvUWgb50k08NKlGZf9",
];

const CARD_TITLES = ["1. تأكيد الطلبات", "2. توصيل 58 ولاية", "3. تحصيل المبالغ"];
const CARD_SUBTITLES = [
  "تصفية سريعة بالمكالمات",
  "تتبع فوري لشركات الشحن",
  "تسويات مالية دقيقة بالدينار",
];
const CARD_ALTS = ["تأكيد الطلب", "توصيل 58 ولاية", "تحصيل المبلغ"];

const STATUS_MSGS = [
  "جلب طلبات التأكيد الجديدة...",
  "ربط المسارات عبر 58 ولاية...",
  "حساب تسويات الدفع عند الاستلام...",
];
const PROGRESS_WIDTHS = ["33%", "66%", "100%"];
const POSITIONS = ["front", "right", "left"];

function LoadingScreen() {
  const { user, storeLoaded, storeName, storeWilaya, onboardingCompleted, loading } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % 3), 2400);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (loading) return;
    if (!user) {
      navigate({ to: "/auth", replace: true });
      return;
    }
    if (!storeLoaded) return;
    const timer = setTimeout(() => {
      navigate({ to: onboardingCompleted ? "/dashboard" : "/onboarding", replace: true });
    }, 4000);
    return () => clearTimeout(timer);
  }, [loading, user, storeLoaded, onboardingCompleted, navigate]);

  const storeLabel = storeName
    ? `${storeName}${storeWilaya ? ` · ${storeWilaya}` : ""}`
    : "…";

  return (
    <main
      dir="rtl"
      className="min-h-screen w-full bg-surface relative flex flex-col items-center justify-center gap-6 px-6 py-12 overflow-hidden"
    >
      <div className="absolute w-[620px] h-[620px] rounded-full bg-accent/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 flex items-center gap-3 px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant shadow-sm">
        <div className="w-10 h-10 rounded-lg bg-surface border border-outline-variant flex items-center justify-center p-1.5">
          <BrandMark size={40} />
        </div>
        <div className="flex flex-col text-right">
          <div className="flex items-center gap-2">
            <span className="font-mono text-title-md text-on-surface font-semibold" dir="ltr">
              COD YOU
            </span>
            <span className="live-dot w-2 h-2 rounded-full bg-accent" />
          </div>
          <span className="font-body text-label-md text-on-surface-variant">{storeLabel}</span>
        </div>
      </div>

      <section className="cards-stage-3d relative z-10 w-full max-w-[660px] h-[290px] flex items-center justify-center">
        {CARD_IMAGES.map((src, i) => (
          <article
            key={i}
            className="stack-card-3d rounded-xl bg-surface-container-lowest border border-outline-variant p-4 shadow-md flex flex-col items-center text-center gap-3"
            data-pos={POSITIONS[(i - step + 3) % 3]}
          >
            <div className="w-full h-36 rounded-lg bg-surface overflow-hidden flex items-center justify-center">
              <img src={src} alt={CARD_ALTS[i]} className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-headline text-title-md text-on-surface">{CARD_TITLES[i]}</span>
              <span className="font-body text-label-md text-on-surface-variant">{CARD_SUBTITLES[i]}</span>
            </div>
          </article>
        ))}
      </section>

      <div className="relative z-10 w-full max-w-[460px] rounded-xl bg-surface-container-lowest border border-outline-variant px-6 py-4 shadow-sm flex flex-col gap-3 text-center">
        <h1 className="font-headline text-title-lg text-on-surface">جاري تحميل بيئة العمل الذكية</h1>
        <div className="w-full h-2 rounded-full bg-surface-container-low overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-l from-primary via-accent to-primary transition-all duration-700"
            style={{ width: PROGRESS_WIDTHS[step] }}
          />
        </div>
        <div className="flex items-center justify-between font-body text-label-md text-on-surface-variant">
          <span>{STATUS_MSGS[step]}</span>
          <span className="font-mono text-primary font-semibold" dir="ltr">
            COD • 3D
          </span>
        </div>
      </div>
    </main>
  );
}
