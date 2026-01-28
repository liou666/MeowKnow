import { setRequestLocale, getTranslations } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "terms" });
  return {
    title: t("pageTitle"),
  };
}

export default async function TermsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("terms");
  const nav = await getTranslations("nav");
  const footer = await getTranslations("footer");

  return (
    <div className="min-h-screen bg-background">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-[var(--border-color)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <Image src="/logo.png" alt={nav("appName")} width={42} height={42} className="rounded-lg" />
              <span className="font-semibold text-lg">{nav("appName")}</span>
            </Link>
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">{t("title")}</h1>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-6 text-text-secondary">
            <p className="text-sm">{t("lastUpdated")}</p>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">{t("acceptance.title")}</h2>
              <p>{t("acceptance.content")}</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">{t("service.title")}</h2>
              <p>{t("service.content")}</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">{t("usage.title")}</h2>
              <p>{t("usage.intro")}</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>{t("usage.item1")}</li>
                <li>{t("usage.item2")}</li>
                <li>{t("usage.item3")}</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">{t("disclaimer.title")}</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>{t("disclaimer.item1")}</li>
                <li>{t("disclaimer.item2")}</li>
                <li>{t("disclaimer.item3")}</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">{t("ip.title")}</h2>
              <p>{t("ip.content")}</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">{t("changes.title")}</h2>
              <p>{t("changes.content")}</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">{t("contact.title")}</h2>
              <p>{t("contact.content")}</p>
              <p>
                <a href="mailto:support@meowknow.app" className="text-primary hover:underline">support@meowknow.app</a>
              </p>
            </section>
          </div>
        </div>
      </main>

      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-[var(--border-color)]">
        <div className="max-w-6xl mx-auto flex justify-between items-center text-sm text-text-secondary">
          <p>© {new Date().getFullYear()} {footer("copyright")}</p>
          <Link href="/" className="hover:text-primary transition-colors">← {t("backHome")}</Link>
        </div>
      </footer>
    </div>
  );
}
