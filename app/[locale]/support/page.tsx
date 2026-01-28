import { setRequestLocale, getTranslations } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "support" });
  return {
    title: t("pageTitle"),
  };
}

export default async function SupportPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("support");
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

          <div className="space-y-8">
            <section className="card p-6 sm:p-8">
              <h2 className="text-xl font-semibold mb-4">{t("contact.title")}</h2>
              <p className="text-text-secondary mb-4">{t("contact.content")}</p>
              <a
                href="mailto:support@meowknow.app"
                className="inline-flex items-center gap-2 text-primary hover:underline"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                support@meowknow.app
              </a>
            </section>

            <section className="card p-6 sm:p-8">
              <h2 className="text-xl font-semibold mb-6">{t("faq.title")}</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium mb-2">{t("faq.q1.question")}</h3>
                  <p className="text-text-secondary text-sm">{t("faq.q1.answer1")}</p>
                  <p className="text-text-secondary text-sm mt-1">{t("faq.q1.answer2")}</p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">{t("faq.q2.question")}</h3>
                  <p className="text-text-secondary text-sm">{t("faq.q2.answer1")}</p>
                  <p className="text-text-secondary text-sm mt-1">{t("faq.q2.answer2")}</p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">{t("faq.q3.question")}</h3>
                  <p className="text-text-secondary text-sm">{t("faq.q3.answer1")}</p>
                  <p className="text-text-secondary text-sm mt-1">{t("faq.q3.answer2")}</p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">{t("faq.q4.question")}</h3>
                  <p className="text-text-secondary text-sm">{t("faq.q4.answer1")}</p>
                  <p className="text-text-secondary text-sm mt-1">{t("faq.q4.answer2")}</p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">{t("faq.q5.question")}</h3>
                  <p className="text-text-secondary text-sm">{t("faq.q5.answer1")}</p>
                  <p className="text-text-secondary text-sm mt-1">{t("faq.q5.answer2")}</p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">{t("faq.q6.question")}</h3>
                  <p className="text-text-secondary text-sm">{t("faq.q6.answer1")}</p>
                  <p className="text-text-secondary text-sm mt-1">{t("faq.q6.answer2")}</p>
                </div>
              </div>
            </section>

            <section className="card p-6 sm:p-8">
              <h2 className="text-xl font-semibold mb-4">{t("about.title")}</h2>
              <div className="space-y-2 text-text-secondary text-sm">
                <p><strong>{t("about.name")}</strong> {nav("appName")}</p>
                <p><strong>{t("about.requirements")}</strong> iOS 17.0+</p>
              </div>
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
