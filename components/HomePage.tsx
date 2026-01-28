"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { AppleIcon, CareIcons } from "./icons";

const APP_STORE_LINK = "https://apps.apple.com/app/id6758228626";

function useFadeInOnScroll() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return ref;
}

function FeatureCard({
  title,
  description,
  highlights,
}: {
  title: string;
  description: string;
  highlights: string[];
}) {
  const ref = useFadeInOnScroll();
  return (
    <section ref={ref} className="card p-6 sm:p-8 opacity-0">
      <h3 className="text-xl sm:text-2xl font-semibold mb-3">{title}</h3>
      <p className="text-text-secondary mb-5 leading-relaxed">{description}</p>
      <ul className="space-y-2">
        {highlights.map((item, index) => (
          <li key={index} className="flex items-center gap-2 text-sm text-text-secondary">
            <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

function CareDimensionCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="card p-4 sm:p-5 text-center">
      <div className="w-8 h-8 mx-auto mb-2 text-primary">{icon}</div>
      <h4 className="font-semibold mb-1">{title}</h4>
      <p className="text-sm text-text-secondary">{description}</p>
    </div>
  );
}

export default function HomePage() {
  const t = useTranslations();
  const locale = useLocale();

  const screenshotPath = locale === "zh" ? "/zh/hero-screenshot.png" : "/en/hero-screenshot.png";

  // Get other languages for the language switcher
  const otherLanguages = {
    en: { zh: "中文", fr: "Français" },
    zh: { en: "English", fr: "Français" },
    fr: { en: "English", zh: "中文" },
  }[locale] || { zh: "中文", fr: "Français" };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-[var(--border-color)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Image src="/logo.png" alt={t("nav.appName")} width={42} height={42} className="rounded-lg" />
              <span className="font-semibold text-lg">{t("nav.appName")}</span>
            </div>
            <a
              href={APP_STORE_LINK}
              className="btn-primary px-4 py-2 rounded-full text-white text-sm font-medium flex items-center gap-2"
            >
              <AppleIcon />
              <span className="hidden sm:inline">{t("nav.download")}</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6">
                <span className="gradient-text">{t("nav.appName")}</span>
                <br />
                <span className="text-foreground">{t("hero.tagline")}</span>
              </h1>
              <p className="text-lg sm:text-xl text-text-secondary mb-8 leading-relaxed">
                {t("hero.subtitle")}
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-3 mb-8">
                <span className="badge px-4 py-2 text-sm font-medium flex items-center gap-2">
                  {t("hero.badge1")}
                </span>
                <span className="badge px-4 py-2 text-sm font-medium flex items-center gap-2">
                  {t("hero.badge2")}
                </span>
                <span className="badge px-4 py-2 text-sm font-medium flex items-center gap-2">
                  {t("hero.badge3")}
                </span>
              </div>

              <a
                href={APP_STORE_LINK}
                className="btn-primary inline-flex items-center gap-3 px-8 py-4 rounded-full text-white font-semibold text-lg"
              >
                <AppleIcon />
                {t("hero.cta")}
              </a>
              <p className="mt-4 text-sm text-text-secondary">{t("hero.requirement")}</p>
            </div>

            <div className="relative flex justify-center">
              <div className="float-animation">
                <Image
                  src={screenshotPath}
                  alt={`${t("nav.appName")} App Screenshot`}
                  width={300}
                  height={533}
                  priority
                />
              </div>
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary-light/10 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider max-w-4xl mx-auto" />

      {/* Features Section */}
      <section id="features" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">{t("features.sectionTitle")}</h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              {t("features.sectionSubtitle")}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
            <FeatureCard
              title={t("features.card1.title")}
              description={t("features.card1.description")}
              highlights={[
                t("features.card1.highlight1"),
                t("features.card1.highlight2"),
                t("features.card1.highlight3"),
                t("features.card1.highlight4"),
                t("features.card1.highlight5"),
              ]}
            />
            <FeatureCard
              title={t("features.card2.title")}
              description={t("features.card2.description")}
              highlights={[
                t("features.card2.highlight1"),
                t("features.card2.highlight2"),
                t("features.card2.highlight3"),
                t("features.card2.highlight4"),
              ]}
            />
            <FeatureCard
              title={t("features.card3.title")}
              description={t("features.card3.description")}
              highlights={[
                t("features.card3.highlight1"),
                t("features.card3.highlight2"),
                t("features.card3.highlight3"),
                t("features.card3.highlight4"),
              ]}
            />
            <FeatureCard
              title={t("features.card4.title")}
              description={t("features.card4.description")}
              highlights={[
                t("features.card4.highlight1"),
                t("features.card4.highlight2"),
                t("features.card4.highlight3"),
              ]}
            />
          </div>
        </div>
      </section>

      {/* Care Dimensions Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-primary/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">{t("care.sectionTitle")}</h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              {t("care.sectionSubtitle")}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <CareDimensionCard icon={CareIcons.grooming} title={t("care.grooming.title")} description={t("care.grooming.description")} />
            <CareDimensionCard icon={CareIcons.diet} title={t("care.diet.title")} description={t("care.diet.description")} />
            <CareDimensionCard icon={CareIcons.exercise} title={t("care.exercise.title")} description={t("care.exercise.description")} />
            <CareDimensionCard icon={CareIcons.social} title={t("care.social.title")} description={t("care.social.description")} />
            <CareDimensionCard icon={CareIcons.health} title={t("care.health.title")} description={t("care.health.description")} />
            <CareDimensionCard icon={CareIcons.environment} title={t("care.environment.title")} description={t("care.environment.description")} />
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-12 text-center">{t("value.sectionTitle")}</h2>
          <div className="grid sm:grid-cols-2 gap-8 sm:gap-10">
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">{t("value.prop1.title")}</h3>
              <p className="text-text-secondary">{t("value.prop1.description")}</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">{t("value.prop2.title")}</h3>
              <p className="text-text-secondary">{t("value.prop2.description")}</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">{t("value.prop3.title")}</h3>
              <p className="text-text-secondary">{t("value.prop3.description")}</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">{t("value.prop4.title")}</h3>
              <p className="text-text-secondary">{t("value.prop4.description")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="card p-8 sm:p-12 text-center bg-gradient-to-br from-primary-light/10 to-primary/10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
              {t("cta.title")}
            </h2>
            <p className="text-text-secondary text-lg mb-8">
              {t("cta.subtitle")}
            </p>
            <a
              href={APP_STORE_LINK}
              className="btn-primary inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-white font-semibold text-lg"
            >
              <AppleIcon />
              {t("cta.button")}
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-[var(--border-color)]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <Image src="/logo.png" alt={t("nav.appName")} width={42} height={42} className="rounded-lg" />
              <span className="font-semibold">{t("nav.appName")}</span>
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-sm text-text-secondary">
              <Link href="/privacy" className="hover:text-primary transition-colors">
                {t("footer.privacy")}
              </Link>
              <Link href="/terms" className="hover:text-primary transition-colors">
                {t("footer.terms")}
              </Link>
              <Link href="/support" className="hover:text-primary transition-colors">
                {t("footer.support")}
              </Link>
            </div>

            <div className="flex items-center gap-3 text-sm text-text-secondary">
              {Object.entries(otherLanguages).map(([code, name], index) => (
                <span key={code} className="flex items-center gap-3">
                  {index > 0 && <span className="text-border-color">·</span>}
                  <Link href="/" locale={code as "en" | "zh" | "fr"} className="hover:text-primary transition-colors">
                    {name}
                  </Link>
                </span>
              ))}
              <span className="text-border-color">|</span>
              <span>© {new Date().getFullYear()} {t("footer.copyright")}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
