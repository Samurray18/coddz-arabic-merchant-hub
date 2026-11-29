import { Link } from "@tanstack/react-router";
import { useLanguage } from "@/hooks/use-language";
import { BRAND_NAME, BRAND_NAME_AR, CARRIER_OPTIONS } from "@/lib/coddz";
import type { TranslationBundle } from "@/lib/i18n";
import { BrandMark } from "@/components/brand-logo";
import { CarrierTile } from "@/components/carrier-logo";
import { PLANS } from "@/config/plans";

function MaterialIcon({ name, className = "" }: { name: string; className?: string }) {
  return (
    <span className={`material-symbols-outlined${className ? ` ${className}` : ""}`} aria-hidden="true">
      {name}
    </span>
  );
}

const FEATURE_TONES = {
  mint: "bg-accent-container text-on-accent-container",
  primary: "bg-primary-container text-on-primary-container",
  success: "bg-success-container text-on-success-container",
} as const;

const CARRIER_ORDER = ["yalidine", "zrexpress", "dhd", "noest", "maystro", "ecotrack", "guepex", "procolis"] as const;

function DashboardPreview({ t }: { t: TranslationBundle }) {
  const cards = [
    { label: t.dashboard.todayOrders, value: "128", icon: "receipt_long" },
    { label: t.dashboard.revenue, value: t.landing.heroProfitValue, icon: "payments" },
    { label: t.dashboard.awaitingConfirmation, value: "24", icon: "schedule" },
  ];
  const rows = [
    { id: "#CY-8492", customer: "Yalidine • 16", status: "confirmed" as const },
    { id: "#CY-8491", customer: "ZR Express • 16", status: "shipped" as const },
    { id: "#CY-8490", customer: "DHD • 16", status: "delivered" as const },
  ];

  return (
    <div className="flex h-full min-h-[360px] flex-col gap-3 bg-surface p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <BrandMark size={24} />
          <span className="font-headline text-title-md text-on-surface">COD YOU</span>
        </div>
        <span className="rounded-full bg-accent-container px-2.5 py-1 font-headline text-label-sm text-on-accent-container">
          {t.dashboard.chartTitle}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {cards.map((card) => (
          <div key={card.label} className="rounded-lg border border-outline-variant bg-surface-container-lowest p-2.5">
            <div className="flex items-center gap-1.5 text-primary">
              <MaterialIcon name={card.icon} className="text-[16px]" />
              <span className="font-body text-label-sm text-on-surface-variant">{card.label}</span>
            </div>
            <div className="mt-1 font-headline text-title-md text-on-surface tabular-nums" dir="ltr">
              {card.value}
            </div>
          </div>
        ))}
      </div>

      <div className="flex-1 rounded-lg border border-outline-variant bg-surface-container-lowest p-3">
        <div className="flex items-center justify-between border-b border-outline-variant/70 pb-2">
          <span className="font-headline text-title-md text-on-surface">{t.orders.title}</span>
          <MaterialIcon name="more_horiz" className="text-[18px] text-on-surface-variant" />
        </div>
        <div className="mt-2 flex flex-col gap-2">
          {rows.map((row) => (
            <div
              key={row.id}
              className="grid grid-cols-[auto_1fr_auto] items-center gap-2 rounded-md bg-surface-container-low px-2 py-2"
            >
              <span className="font-mono text-label-sm text-primary tabular-nums" dir="ltr">
                {row.id}
              </span>
              <span className="font-body text-body-md text-on-surface-variant">{row.customer}</span>
              <span className="rounded-full bg-success-container px-2 py-0.5 font-headline text-label-sm text-on-success-container">
                {t.status[row.status]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function WorkflowArt({ variant }: { variant: 0 | 1 | 2 }) {
  const art = ([
    { start: "storefront", end: "api", tone: FEATURE_TONES.mint },
    { start: "support_agent", end: "local_shipping", tone: FEATURE_TONES.primary },
    { start: "bar_chart", end: "payments", tone: FEATURE_TONES.success },
  ] as const)[variant];

  return (
    <div className="flex h-40 items-center justify-center rounded-lg border border-outline-variant/60 bg-surface-container-lowest" dir="ltr">
      <div className="flex items-center gap-4">
        <span className={`flex h-14 w-14 items-center justify-center rounded-xl ${art.tone}`}>
          <MaterialIcon name={art.start} className="text-[28px]" />
        </span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-outline-variant bg-surface text-primary">
          <MaterialIcon name="arrow_forward" className="text-[18px]" />
        </span>
        <span className="flex h-14 w-14 items-center justify-center rounded-xl border border-outline-variant bg-surface text-primary">
          <MaterialIcon name={art.end} className="text-[28px]" />
        </span>
      </div>
    </div>
  );
}

export function LandingPage() {
  const { lang, setLang, t } = useLanguage();
  const brand = lang === "ar" ? BRAND_NAME_AR : BRAND_NAME;
  const arrow = lang === "ar" ? "arrow_back" : "arrow_forward";

  const stats = [
    { label: t.landing.statTracking, icon: "radar" },
    { label: t.landing.statProfit, icon: "calculate" },
    { label: t.landing.statWilayasPriced, icon: "map" },
  ];
  const features = [
    { icon: "receipt_long", title: t.landing.featureOrdersTitle, desc: t.landing.featureOrdersDesc, tone: FEATURE_TONES.mint },
    { icon: "support_agent", title: t.landing.featureCallCenterTitle, desc: t.landing.featureCallCenterDesc, tone: FEATURE_TONES.primary },
    { icon: "verified_user", title: t.landing.featureFakeOrdersTitle, desc: t.landing.featureFakeOrdersDesc, tone: FEATURE_TONES.success },
    { icon: "local_shipping", title: t.landing.featureDeliveryTitle, desc: t.landing.featureDeliveryDesc, tone: FEATURE_TONES.mint },
    { icon: "inventory_2", title: t.nav.inventory, desc: t.landing.featureInventoryDesc, tone: FEATURE_TONES.primary },
    { icon: "bar_chart", title: t.landing.featureAnalyticsTitle, desc: t.landing.featureAnalyticsDesc, tone: FEATURE_TONES.success },
    { icon: "hub", title: t.landing.featureStoreIntegrationTitle, desc: t.landing.featureStoreIntegrationDesc, tone: FEATURE_TONES.mint },
    { icon: "chat", title: t.landing.featureSmsWhatsappTitle, desc: t.landing.featureSmsWhatsappDesc, tone: FEATURE_TONES.primary },
    { icon: "group", title: t.landing.featureTeamTitle, desc: t.landing.featureTeamDesc, tone: FEATURE_TONES.success },
  ];
  const steps = [
    { title: t.landing.stepConnect, desc: t.landing.stepConnectDesc },
    { title: t.landing.stepConfirm, desc: t.landing.stepConfirmDesc },
    { title: t.landing.stepTrack, desc: t.landing.stepTrackDesc },
  ];
  const planCopy = {
    starter: { orderLimit: t.plans.starterOrderLimit, features: t.plans.starterFeatures, badge: t.landing.planStarterBadge, cta: t.landing.planStarterCta },
    pro: { orderLimit: t.plans.proOrderLimit, features: t.plans.proFeatures, badge: t.landing.planProBadge, cta: t.landing.planProCta },
    business: { orderLimit: t.plans.businessOrderLimit, features: t.plans.businessFeatures, badge: t.landing.planBusinessBadge, cta: t.landing.planBusinessCta },
  };
  const currency = lang === "ar" ? "دج" : "DA";
  const carriers = CARRIER_ORDER.map((key) => CARRIER_OPTIONS.find((option) => option.key === key)!);

  return (
    <div className="landing-design flex min-h-screen flex-col bg-surface font-body text-on-surface">
      <header className="sticky top-0 z-30 border-b border-outline-variant bg-surface/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-gutter-lg px-gutter-xl py-3.5">
          <Link to="/" className="flex shrink-0 items-center gap-gutter-sm">
            <BrandMark size={40} />
            <div className="flex flex-col">
              <span className="font-headline text-title-lg leading-tight text-on-surface">{brand}</span>
              <span className="font-body text-label-sm leading-tight text-primary">{t.landing.brandTagline}</span>
            </div>
          </Link>

          <nav aria-label={t.nav.landing} className="hidden items-center gap-7 md:flex">
            <a href="#features" className="font-body text-body-md text-on-surface-variant transition-colors duration-state-change hover:text-primary">
              {t.nav.features}
            </a>
            <a href="#carriers" className="font-body text-body-md text-on-surface-variant transition-colors duration-state-change hover:text-primary">
              {t.landing.navCarriers}
            </a>
            <a href="#workflow" className="font-body text-body-md text-on-surface-variant transition-colors duration-state-change hover:text-primary">
              {t.nav.howItWorks}
            </a>
            <a href="#pricing" className="font-body text-body-md text-on-surface-variant transition-colors duration-state-change hover:text-primary">
              {t.nav.pricing}
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-gutter-md">
            <select
              value={lang}
              onChange={(event) => setLang(event.target.value as "ar" | "fr" | "en")}
              aria-label="Language"
              className="rounded-md border border-outline-variant bg-surface px-2 py-1 font-body text-label-sm text-on-surface-variant"
            >
              <option value="ar">AR</option>
              <option value="fr">FR</option>
              <option value="en">EN</option>
            </select>
            <Link
              to="/auth"
              className="hidden rounded-md px-3.5 py-2 font-headline text-label-md text-on-surface transition-colors duration-state-change hover:bg-surface-container-low sm:inline-flex"
            >
              {t.nav.signIn}
            </Link>
            <Link
              to="/signup"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-primary px-5 py-2.5 font-headline text-label-md text-on-primary shadow-sm transition-colors duration-state-change hover:bg-success"
            >
              <span>{t.landing.ctaStartFree}</span>
              <MaterialIcon name={arrow} className="text-[16px]" />
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full">
        <section className="relative overflow-hidden border-b border-outline-variant bg-linear-to-b from-primary-container/25 via-surface to-surface">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-gutter-xl py-14 lg:grid-cols-12">
            <div className="flex flex-col gap-5 lg:col-span-6">
              <div className="inline-flex self-start items-center gap-2 rounded-full border border-outline-variant bg-surface-container-lowest px-3.5 py-1.5 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-accent" />
                <span className="font-headline text-label-sm text-primary">{t.landing.heroEyebrow}</span>
              </div>

              <h1 className="font-display text-display-lg text-on-surface text-balance">
                {t.landing.heroTitlePrefix} <span className="text-primary">{t.landing.heroTitleAccent}</span>{" "}
                {t.landing.heroTitleSuffix}
              </h1>

              <p className="font-body text-body-lg leading-relaxed text-on-surface-variant text-pretty max-w-prose">
                {t.landing.heroSub}
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-1">
                <Link
                  to="/signup"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 font-headline text-label-lg text-on-primary shadow-sm transition-colors duration-state-change hover:bg-success"
                >
                  <MaterialIcon name="rocket_launch" className="text-[20px]" />
                  <span>{t.landing.ctaStartFree}</span>
                </Link>
                <a
                  href="#workflow"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-outline-variant bg-surface-container-lowest px-5 py-3.5 font-headline text-label-lg text-on-surface transition-colors duration-state-change hover:bg-surface-container-low"
                >
                  <MaterialIcon name="play_circle" className="text-[18px] text-primary" />
                  <span>{t.nav.howItWorks}</span>
                </a>
              </div>

              <div className="grid grid-cols-1 gap-3 border-t border-outline-variant/70 pt-3 sm:grid-cols-3">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-center gap-2 rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2.5 shadow-sm"
                  >
                    <MaterialIcon name={stat.icon} className="text-[18px] shrink-0 text-primary" />
                    <span className="font-headline text-label-sm text-on-surface">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative py-4 lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-outline-variant bg-surface shadow-lg">
                <DashboardPreview t={t} />
              </div>

              <div className="mt-3 flex w-full items-center gap-3 rounded-lg border border-outline-variant bg-surface-container-lowest p-3.5 shadow-md lg:absolute lg:right-0 lg:top-8 lg:mt-0 lg:w-64">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent-container text-on-accent-container">
                  <MaterialIcon name="check_circle" className="text-[20px]" />
                </span>
                <div className="flex min-w-0 flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-headline text-label-md text-on-surface">{t.landing.heroConfirmedOrder}</span>
                    <span className="font-mono text-label-sm text-primary tabular-nums" dir="ltr">
                      #CY-8492
                    </span>
                  </div>
                  <span className="font-body text-label-sm text-on-surface-variant">{t.landing.heroOrderSent}</span>
                </div>
              </div>

              <div className="mt-3 flex w-full items-center justify-between gap-5 rounded-xl border border-outline-variant bg-surface-container-lowest p-4 shadow-md lg:absolute lg:bottom-[-8px] lg:left-4 lg:mt-0 lg:w-72">
                <div className="flex flex-col gap-0.5">
                  <span className="font-body text-label-sm text-on-surface-variant">{t.landing.heroNetProfit}</span>
                  <span className="font-headline text-headline-md text-on-surface tabular-nums" dir="ltr">
                    {t.landing.heroProfitValue}
                  </span>
                  <span className="font-headline text-label-sm text-primary">{t.landing.heroProfitNote}</span>
                </div>
                <div className="flex h-10 shrink-0 items-end gap-1" aria-hidden="true">
                  <span className="h-4 w-2 rounded-sm bg-primary-container" />
                  <span className="h-6 w-2 rounded-sm bg-primary-container" />
                  <span className="h-5 w-2 rounded-sm bg-accent" />
                  <span className="h-8 w-2 rounded-sm bg-accent" />
                  <span className="h-10 w-2 rounded-sm bg-primary" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="mx-auto flex max-w-[1200px] flex-col gap-6 px-gutter-xl py-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-headline text-label-md text-primary">{t.landing.platformEyebrow}</span>
              <h2 className="font-headline text-headline-lg text-on-surface">{t.landing.featuresHeading}</h2>
            </div>
            <Link to="/dashboard" className="font-headline text-label-md text-primary hover:underline">
              {t.landing.previewDashboard}
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="flex h-full items-start justify-between gap-3 rounded-xl border border-outline-variant bg-surface-container-lowest p-5 shadow-sm"
              >
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-title-md text-on-surface">{feature.title}</h3>
                  <p className="font-body text-body-md text-on-surface-variant">{feature.desc}</p>
                </div>
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md ${feature.tone}`}>
                  <MaterialIcon name={feature.icon} className="text-[20px]" />
                </span>
              </article>
            ))}
          </div>
        </section>

        <section id="workflow" className="border-y border-outline-variant bg-surface-container-lowest">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-gutter-xl py-10">
            <div className="flex flex-col gap-1">
              <span className="font-headline text-label-md text-primary">{t.landing.stepsEyebrow}</span>
              <h2 className="font-headline text-headline-lg text-on-surface">{t.landing.stepsHeading}</h2>
            </div>

            <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-3">
              {steps.map((step, index) => (
                <article key={step.title} className="flex h-full flex-col gap-4 rounded-xl border border-outline-variant bg-surface p-5">
                  <WorkflowArt variant={index as 0 | 1 | 2} />
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary font-headline text-label-lg text-on-primary">
                      {index + 1}
                    </span>
                    <div className="flex flex-col gap-1">
                      <h3 className="font-headline text-title-md text-on-surface">{step.title}</h3>
                      <p className="font-body text-body-md text-on-surface-variant">{step.desc}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="carriers" className="mx-auto flex max-w-[1200px] flex-col gap-5 px-gutter-xl py-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-headline text-headline-md text-on-surface">{t.landing.carriersStripTitle}</h2>
            <Link to="/integrations" className="font-headline text-label-md text-primary hover:underline">
              {t.landing.integrationSettings}
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {carriers.map((carrier) => (
              <div
                key={carrier.key}
                className="flex items-center gap-3 rounded-xl border border-outline-variant bg-surface-container-lowest px-4 py-3 shadow-sm"
              >
                <CarrierTile carrier={carrier.name} size="md" />
                <span className="font-headline text-title-md text-on-surface">{carrier.name}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="pricing" className="mx-auto flex max-w-[1200px] flex-col gap-6 px-gutter-xl pb-14">
          <div className="flex flex-col gap-1">
            <span className="font-headline text-label-md text-primary">{t.landing.pricingEyebrow}</span>
            <h2 className="font-headline text-headline-lg text-on-surface">{t.landing.pricingHeading}</h2>
          </div>

          <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-3">
            {PLANS.map((plan) => {
              const copy = planCopy[plan.copyKey];
              const highlighted = Boolean(plan.highlighted);
              return (
                <article
                  key={plan.name}
                  className={`flex h-full flex-col justify-between gap-6 rounded-xl p-6 shadow-sm ${
                    highlighted ? "bg-primary text-on-primary shadow-md" : "border border-outline-variant bg-surface-container-lowest"
                  }`}
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-headline text-title-lg">{plan.name}</span>
                      <span
                        className={`rounded-full px-3 py-1 font-headline text-label-sm ${
                          highlighted ? "bg-accent text-on-accent" : "bg-surface-container-low text-on-surface-variant"
                        }`}
                      >
                        {copy.badge}
                      </span>
                    </div>

                    <div className="flex items-baseline gap-1.5">
                      <span className="font-display text-headline-lg tabular-nums" dir="ltr">
                        {plan.priceDzd.toLocaleString("en-US")} {currency}
                      </span>
                      <span className={`font-body text-body-md ${highlighted ? "text-primary-container" : "text-on-surface-variant"}`}>
                        {t.landing.perMonth}
                      </span>
                    </div>

                    <ul
                      className={`flex flex-col gap-2.5 border-t pt-3 font-body text-body-md ${
                        highlighted ? "border-on-primary/15" : "border-outline-variant text-on-surface-variant"
                      }`}
                    >
                      {copy.features.slice(0, 3).map((feature) => (
                        <li key={feature} className="flex items-center gap-2">
                          <MaterialIcon
                            name="check_circle"
                            className={`text-[18px] ${highlighted ? "text-accent" : "text-primary"}`}
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to="/signup"
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-md px-4 py-3 font-headline text-label-lg transition-colors duration-state-change ${
                      highlighted
                        ? "bg-accent text-on-accent hover:bg-accent-container"
                        : "border border-outline-variant bg-surface-container-low text-on-surface hover:bg-surface-container"
                    }`}
                  >
                    <span>{copy.cta}</span>
                    {highlighted && <MaterialIcon name={arrow} className="text-[18px]" />}
                  </Link>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-outline-variant bg-surface-container-low">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-gutter-xl py-6">
          <div className="flex items-center gap-3">
            <BrandMark size={28} />
            <span className="font-headline text-title-md text-on-surface">{brand}</span>
            <span className="text-on-surface-variant">•</span>
            <span className="font-body text-body-md text-on-surface-variant">{t.landing.footerLocation}</span>
          </div>
          <p className="font-body text-label-sm text-on-surface-variant">
            {t.landing.footerRights} © 2026 {brand}
          </p>
        </div>
      </footer>
    </div>
  );
}
