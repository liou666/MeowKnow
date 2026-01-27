import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Terms of Use - MeowKnow",
  description: "MeowKnow Terms of Use",
};

export default function TermsPageEN() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-[var(--border-color)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <Image src="/logo.png" alt="MeowKnow" width={32} height={32} className="rounded-lg" />
              <span className="font-semibold text-lg">MeowKnow</span>
            </Link>
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">Terms of Use</h1>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-6 text-text-secondary">
            <p className="text-sm">Last updated: January 2025</p>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">Acceptance of Terms</h2>
              <p>
                Welcome to MeowKnow (&quot;the App&quot;). By downloading, installing, or using this App, you confirm that you have read, understood, and agree to be bound by these Terms of Use. If you do not agree to any part of these terms, please stop using the App.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">Service Description</h2>
              <p>
                MeowKnow is an app for cat breed recognition and collection. The App uses image analysis technology to help users identify cat breeds and build a personal cat collection.
              </p>
              <p>Please note:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>AI recognition results are for reference only and cannot guarantee complete accuracy</li>
                <li>Breed information and care tips are provided as general reference and do not constitute professional veterinary or medical advice</li>
                <li>This App should not be used for any professional diagnosis or decision-making scenarios</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">User Conduct</h2>
              <p>When using this App, you agree to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Only upload photos or content that you have the legal right to use</li>
                <li>Not use the App for any illegal or inappropriate purposes</li>
                <li>Not attempt to reverse engineer, crack, tamper with, or interfere with the normal operation of the App</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">Intellectual Property</h2>
              <p>
                The App and its related content (including but not limited to text, images, icons, interface design, and functional structure) are protected by relevant laws and regulations. Without permission, no individual or organization may copy, modify, distribute, or use for commercial purposes.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">Disclaimer</h2>
              <p>To the extent permitted by law:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>The App is provided &quot;as is&quot; without any express or implied warranties regarding the accuracy or completeness of recognition results or content</li>
                <li>AI recognition results may contain errors; users should not rely on them as the sole basis for judgment</li>
                <li>For cat health or care issues, please consult professional veterinarians or relevant experts</li>
                <li>The App is not responsible for any indirect or incidental damages arising from the use or inability to use the App</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">Terms Modification</h2>
              <p>
                We may update these Terms of Use from time to time. If there are significant changes to the terms, we will notify you through in-app prompts or other reasonable means. Your continued use of the App after the terms update indicates your acceptance of the updated terms.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">Contact</h2>
              <p>
                If you have any questions about these Terms of Use, please contact us at:
              </p>
              <p>
                <a href="mailto:support@meowknow.app" className="text-primary hover:underline">support@meowknow.app</a>
              </p>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-[var(--border-color)]">
        <div className="max-w-6xl mx-auto flex justify-between items-center text-sm text-text-secondary">
          <p>© {new Date().getFullYear()} MeowKnow</p>
          <Link href="/zh/terms" className="hover:text-primary transition-colors">中文</Link>
        </div>
      </footer>
    </div>
  );
}
