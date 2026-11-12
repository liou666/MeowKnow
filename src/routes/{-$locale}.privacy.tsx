import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "../seo";
import PrivacyPage from "../pages/PrivacyPage";

export const Route = createFileRoute("/{-$locale}/privacy")({
  head: ({ match }) => pageHead(match.context.locale, "/privacy"),
  component: Page,
});

function Page() {
  return <PrivacyPage />;
}
