import { createFileRoute, notFound, Outlet } from "@tanstack/react-router";
import { IntlProvider } from "use-intl";
import { isLocale } from "@/i18n/config";
import { messages } from "@/i18n/messages";

export const Route = createFileRoute("/{-$locale}")({
  beforeLoad: ({ params }) => {
    const locale = params.locale ?? "en";
    if (!isLocale(locale)) throw notFound();
    return { locale };
  },
  component: LocaleLayout,
});

function LocaleLayout() {
  const { locale } = Route.useRouteContext();
  return <IntlProvider locale={locale} messages={messages[locale]} timeZone="UTC"><Outlet /></IntlProvider>;
}
