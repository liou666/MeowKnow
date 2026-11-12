import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "../seo";
import TermsPage from "../pages/TermsPage";

export const Route = createFileRoute("/{-$locale}/terms")({
  head: ({ match }) => pageHead(match.context.locale, "/terms"),
  component: Page,
});

function Page() {
  return <TermsPage />;
}
