import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useLanguage } from "@/hooks/use-language";
import { useAuth } from "@/lib/auth-context";
import { supabase } from "@/integrations/supabase/client";
import { BRAND_NAME, BRAND_NAME_AR } from "@/lib/coddz";
import { AuthAsideBackdrop, AuthAsideIllustration } from "@/components/auth-illustration";

const LOGO_SRC = "/images/stitch/logo.svg";
const REMEMBER_EMAIL_KEY = "codyou.auth.rememberedEmail";
const REMEMBER_AT_KEY = "codyou.auth.rememberedAt";
const REMEMBER_DAYS = 30;

export const Route = createFileRoute("/auth")({
  component: AuthPage,
  head: () => ({ meta: [{ title: `Sign in — ${BRAND_NAME}` }] }),
});

function MaterialIcon({ name, className = "" }: { name: string; className?: string }) {
  return (
    <span aria-hidden="true" className={`material-symbols-outlined ${className}`}>
      {name}
    </span>
  );
}

function readRememberedEmail() {
  try {
    const saved = window.localStorage.getItem(REMEMBER_EMAIL_KEY);
    const savedAt = Number(window.localStorage.getItem(REMEMBER_AT_KEY));
    const fresh = Number.isFinite(savedAt) && Date.now() - savedAt < REMEMBER_DAYS * 86_400_000;
    if (saved && fresh) return saved;
    window.localStorage.removeItem(REMEMBER_EMAIL_KEY);
    window.localStorage.removeItem(REMEMBER_AT_KEY);
  } catch {
    // Storage can be blocked; the form still works without it.
  }
  return "";
}

function saveRememberedEmail(email: string) {
  try {
    window.localStorage.setItem(REMEMBER_EMAIL_KEY, email);
    window.localStorage.setItem(REMEMBER_AT_KEY, String(Date.now()));
  } catch {
    // Storage can be blocked; the form still works without it.
  }
}

function clearRememberedEmail() {
  try {
    window.localStorage.removeItem(REMEMBER_EMAIL_KEY);
    window.localStorage.removeItem(REMEMBER_AT_KEY);
  } catch {
    // Storage can be blocked; the form still works without it.
  }
}

function AuthPage() {
  const { t, lang } = useLanguage();
  const { user, onboardingCompleted, storeLoaded } = useAuth();
  const [googleLoading, setGoogleLoading] = useState(false);
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [resendLoading, setResendLoading] = useState(false);
  const [resendMessage, setResendMessage] = useState("");
  const [needsConfirmation, setNeedsConfirmation] = useState(false);
  const brand = lang === "ar" ? BRAND_NAME_AR : BRAND_NAME;
  const arrow = lang === "ar" ? "arrow_back" : "arrow_forward";
  const currency = lang === "ar" ? "دج" : "DA";

  useEffect(() => {
    setEmail(readRememberedEmail());
  }, []);

  useEffect(() => {
    if (loading) return;
    if (user && storeLoaded) {
      navigate({ to: onboardingCompleted ? "/dashboard" : "/onboarding", replace: true });
    }
  }, [user, storeLoaded, onboardingCompleted, loading, navigate]);

  const handleGoogle = async () => {
    setGoogleLoading(true);
    setError("");
    setResendMessage("");
    setNeedsConfirmation(false);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
    if (error) {
      setError(error.message);
      setGoogleLoading(false);
    }
  };

  const handleResendConfirmation = async () => {
    if (!email.trim()) return;
    setResendLoading(true);
    setResendMessage("");
    const { error } = await supabase.auth.resend({
      type: "signup",
      email: email.trim(),
      options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
    });
    setResendLoading(false);
    if (error) {
      setError(error.message);
      return;
    }
    setError("");
    setNeedsConfirmation(false);
    setResendMessage(t.auth.confirmationResent);
  };

  const handleSignIn = async () => {
    if (!email.trim() || !password) {
      setError(t.auth.enterEmailAndPassword);
      return;
    }
    setLoading(true);
    setError("");
    setResendMessage("");
    setNeedsConfirmation(false);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (error) {
        const msg = error.message.toLowerCase();
        if (msg.includes("invalid")) setError(t.auth.invalidCredentials);
        else if (msg.includes("email not confirmed")) {
          setError(t.auth.confirmEmailFirst);
          setNeedsConfirmation(true);
        } else if (msg.includes("too many")) setError(t.auth.tooManyAttempts);
        else setError(error.message);
        return;
      }
      if (remember) saveRememberedEmail(email.trim());
      else clearRememberedEmail();
      // refresh store to get onboarding status
      const { data: userData } = await supabase.auth.getUser();
      const userId = userData.user?.id;
      let completed = false;
      if (userId) {
        const { data: store } = await supabase
          .from("stores")
          .select("onboarding_completed")
          .eq("owner_id", userId)
          .limit(1)
          .maybeSingle();
        completed =
          (store as { onboarding_completed?: boolean } | null)?.onboarding_completed ?? false;
      }
      navigate({ to: completed ? "/dashboard" : "/onboarding", replace: true });
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "";
      setError(msg || t.common.genericError);
    } finally {
      setLoading(false);
    }
  };

  const values = [
    {
      icon: "support_agent",
      title: t.auth.valueFasterTitle,
      description: t.auth.valueFasterDesc,
    },
    {
      icon: "local_shipping",
      title: t.auth.valueWilayasTitle,
      description: t.auth.valueWilayasDesc,
    },
    {
      icon: "payments",
      title: t.auth.valueProfitsTitle,
      description: t.auth.valueProfitsDesc,
    },
  ];

  return (
    <div className="grid min-h-screen grid-cols-1 bg-surface font-body text-on-surface antialiased lg:grid-cols-2">
      {/* Form column */}
      <div className="flex min-w-0 flex-col justify-between gap-8 bg-linear-to-b from-primary-container/20 via-surface to-surface px-5 py-6 sm:px-10 lg:px-12 lg:py-8">
        <header className="flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-gutter-md">
            <img
              src={LOGO_SRC}
              alt={`${BRAND_NAME} logo`}
              className="h-12 w-12 shrink-0 object-contain sm:h-14 sm:w-14"
            />
            <div className="flex flex-col">
              <span className="font-headline text-headline-md leading-tight text-on-surface">
                {brand}
              </span>
              <span className="font-body text-label-md leading-tight text-primary">
                {t.auth.brandTagline}
              </span>
            </div>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 font-headline text-label-md text-on-surface-variant transition-colors duration-state-change hover:text-primary"
          >
            <span>{t.auth.backHome}</span>
            <MaterialIcon name="arrow_back" className="text-[16px]" />
          </Link>
        </header>

        <main className="mx-auto flex w-full max-w-md flex-col gap-6 py-2 sm:py-8">
          <div className="flex flex-col gap-2">
            <h1 className="font-display text-headline-lg-mobile text-balance text-on-surface sm:text-headline-lg">
              {t.auth.welcomeTitle}
            </h1>
            <p className="font-body text-body-lg text-pretty text-on-surface-variant">
              {t.auth.welcomeSubtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => void handleGoogle()}
            disabled={googleLoading}
            className="inline-flex w-full items-center justify-center gap-3 rounded-lg border border-outline-variant bg-surface-container-lowest px-5 py-3.5 font-headline text-label-lg text-on-surface shadow-sm transition-colors duration-state-change hover:border-primary/40 hover:bg-surface-container-low disabled:cursor-not-allowed disabled:opacity-70"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
              />
            </svg>
            <span>{googleLoading ? t.auth.signingIn : t.auth.continueWithGoogle}</span>
          </button>

          <div className="flex items-center gap-gutter-md">
            <div className="h-px flex-1 bg-outline-variant" />
            <span className="font-body text-label-sm text-on-surface-variant">
              {t.auth.orEmail}
            </span>
            <div className="h-px flex-1 bg-outline-variant" />
          </div>

          <form
            className="flex flex-col gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              void handleSignIn();
            }}
          >
            <div className="flex w-full flex-col gap-1.5">
              <label htmlFor="auth-email" className="font-headline text-label-md text-on-surface">
                {t.auth.email}
              </label>
              <div className="relative flex items-center">
                <span
                  className="pointer-events-none absolute start-3.5 flex items-center text-outline"
                  aria-hidden="true"
                >
                  <MaterialIcon name="mail" className="text-[20px]" />
                </span>
                <input
                  id="auth-email"
                  type="email"
                  autoComplete="email"
                  dir="ltr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-md border border-outline-variant bg-surface-container-lowest py-3 ps-10 pe-4 font-mono text-mono-md text-end text-on-surface focus:border-primary focus:ring-2 focus:ring-accent focus:outline-none"
                />
              </div>
            </div>

            <div className="flex w-full flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="auth-password"
                  className="font-headline text-label-md text-on-surface"
                >
                  {t.auth.password}
                </label>
                <Link
                  to="/reset-password"
                  className="font-headline text-label-sm text-primary hover:underline"
                >
                  {t.auth.forgotLink}
                </Link>
              </div>
              <div className="relative flex items-center">
                <span
                  className="pointer-events-none absolute start-3.5 flex items-center text-outline"
                  aria-hidden="true"
                >
                  <MaterialIcon name="lock" className="text-[20px]" />
                </span>
                <input
                  id="auth-password"
                  type={showPw ? "text" : "password"}
                  autoComplete="current-password"
                  dir="ltr"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-md border border-outline-variant bg-surface-container-lowest py-3 ps-10 pe-11 font-mono text-mono-md text-end text-on-surface focus:border-primary focus:ring-2 focus:ring-accent focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  aria-label={showPw ? t.auth.hidePassword : t.auth.showPassword}
                  aria-pressed={showPw}
                  className="absolute end-3 flex items-center text-on-surface-variant hover:text-primary"
                >
                  <MaterialIcon
                    name={showPw ? "visibility_off" : "visibility"}
                    className="text-[20px]"
                  />
                </button>
              </div>
            </div>

            <label className="inline-flex cursor-pointer select-none items-center gap-2">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="rounded border-outline-variant accent-primary focus:ring-accent"
              />
              <span className="font-body text-body-md text-on-surface-variant">
                {t.auth.rememberMe}
              </span>
            </label>

            {error && (
              <div role="alert" className="rounded-md bg-error-container/40 p-2 text-sm text-error">
                {error}
              </div>
            )}
            {resendMessage && (
              <div className="rounded-md bg-accent-container/40 p-2 text-sm text-primary">
                {resendMessage}
              </div>
            )}
            {needsConfirmation && (
              <button
                type="button"
                onClick={() => void handleResendConfirmation()}
                disabled={resendLoading}
                className="w-full rounded-md border border-outline-variant px-5 py-3 font-headline text-label-lg text-on-surface transition-colors duration-state-change hover:bg-surface-container-low disabled:opacity-70"
              >
                {resendLoading ? "..." : t.auth.resendConfirmation}
              </button>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-3.5 font-headline text-label-lg text-on-primary shadow-sm transition-colors duration-state-change ease-state-change hover:bg-success disabled:cursor-not-allowed disabled:opacity-70"
            >
              <span>{loading ? t.auth.signingIn : t.auth.signInToDashboard}</span>
              <MaterialIcon name={arrow} className="text-[18px]" />
            </button>
          </form>

          <p className="text-center font-body text-body-md text-on-surface-variant">
            {t.auth.noMerchantAccount}{" "}
            <Link to="/signup" className="font-headline text-label-md text-primary hover:underline">
              {t.auth.createStoreFree}
            </Link>
          </p>
        </main>

        <footer className="flex items-center justify-between gap-4 border-t border-outline-variant pt-4">
          <div className="flex items-center gap-2 text-on-surface-variant">
            <MaterialIcon name="verified_user" className="text-[18px] text-primary" />
            <span className="font-body text-label-sm">{t.auth.secureConnection}</span>
          </div>
          <span className="font-body text-label-sm text-on-surface-variant">
            {t.auth.copyright}
          </span>
        </footer>
      </div>

      {/* Illustration column */}
      <aside className="relative flex min-w-0 flex-col justify-between gap-6 overflow-hidden border-outline-variant bg-linear-to-br from-primary-container via-accent-container/45 to-surface-container-low px-5 py-8 sm:px-10 lg:border-s lg:px-12 lg:py-10">
        <AuthAsideBackdrop />

        <div className="relative z-10 flex flex-col gap-3">
          <div className="inline-flex items-center gap-2 self-start rounded-full bg-primary px-3.5 py-1.5 text-on-primary shadow-sm">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="font-headline text-label-sm">{t.auth.asideBadge}</span>
          </div>
          <h2 className="text-balance font-headline text-headline-lg-mobile text-on-surface sm:text-headline-lg">
            {t.auth.asideTitle}
          </h2>
          <p className="text-pretty font-body text-body-lg text-on-surface-variant">
            {t.auth.asideSubtitle}
          </p>
        </div>

        <div className="relative z-10 flex items-center justify-center py-2">
          <AuthAsideIllustration ariaLabel={t.auth.asideIllustrationAlt} currency={currency} />
        </div>

        <div className="relative z-10 grid grid-cols-1 divide-y divide-on-primary/15 rounded-2xl bg-primary p-5 text-on-primary shadow-md sm:grid-cols-3 sm:divide-x sm:divide-x-reverse sm:divide-y-0">
          {values.map((value) => (
            <div key={value.title} className="flex flex-col gap-2 px-0 py-3 sm:px-4 sm:py-0">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-on-primary/15 text-accent">
                  <MaterialIcon name={value.icon} className="text-[18px]" />
                </span>
                <span className="font-headline text-title-md">{value.title}</span>
              </div>
              <span className="font-body text-label-sm text-primary-container">
                {value.description}
              </span>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
