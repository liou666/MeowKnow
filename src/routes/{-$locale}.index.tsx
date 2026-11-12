import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "../seo";
import HomePage from "@/components/HomePage";

export const Route = createFileRoute("/{-$locale}/")({
  head: ({ match }) => pageHead(match.context.locale, "/"),
  component: Page,
});

function Page() {
  const { locale } = Route.useRouteContext();
  return <HomePage locale={locale} />;
}
