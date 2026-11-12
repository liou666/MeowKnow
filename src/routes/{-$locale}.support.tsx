import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "../seo";
import SupportPage from "../pages/SupportPage";

export const Route = createFileRoute("/{-$locale}/support")({
  head: ({ match }) => pageHead(match.context.locale, "/support"),
  component: Page,
});

function Page() {
  return <SupportPage />;
}
