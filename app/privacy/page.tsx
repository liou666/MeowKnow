import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Privacy Policy - MeowKnow",
  description: "MeowKnow Privacy Policy",
};

export default function PrivacyPageEN() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-[var(--border-color)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <Image src="/logo.png" alt="MeowKnow" width={42} height={42} className="rounded-lg" />
              <span className="font-semibold text-lg">MeowKnow</span>
            </Link>
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">Privacy Policy</h1>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-6 text-text-secondary">
            <p className="text-sm">Last updated: January 2025</p>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">Overview</h2>
              <p>
                MeowKnow (&quot;we&quot;) values your privacy and personal information protection. This Privacy Policy explains how we collect, use, and protect your information when you use our app.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">Information Collection</h2>
              <p>When you use our app, we may collect the following information:</p>

              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-foreground">1. Photo Data</h3>
                  <p>Photos you take or select for cat breed recognition.</p>
                  <p>These photos are only used for recognition and are processed locally on your device by default. We do not store or use them for other purposes.</p>
                </div>

                <div>
                  <h3 className="font-medium text-foreground">2. Location Information (Optional)</h3>
                  <p>With your explicit permission, we may record the location when you take photos to display your cat collection footprint within the app.</p>
                  <p>Location is an optional permission that you can disable at any time in system settings.</p>
                </div>

                <div>
                  <h3 className="font-medium text-foreground">3. Device Information</h3>
                  <p>We may collect limited device information (such as system version and device model) to improve app stability and optimize user experience. This information is not used to identify you personally.</p>
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">Information Use</h2>
              <p>The information we collect is only used for:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Providing cat breed recognition features</li>
                <li>Recording and displaying your cat collection and progress</li>
                <li>Improving app features and user experience</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">Data Storage</h2>
              <p>
                Your cat collection and recognition records are stored locally on your device and synced across your devices via Apple&apos;s iCloud service.
              </p>
              <p>
                Synced data is tied to your Apple ID. We do not access, store, or process your iCloud data, nor do we store data on our own servers.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">Third-Party Services</h2>
              <p>
                To provide certain features (such as image recognition), our app may use third-party technical services.
              </p>
              <p>
                In this process, relevant data is only used to complete the corresponding function and will not be used for advertising or other commercial purposes.
              </p>
              <p>
                Third-party service providers follow their respective privacy policies.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">Your Rights</h2>
              <p>You have the right to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Access and manage your in-app data</li>
                <li>Delete your information by clearing app data or uninstalling the app</li>
                <li>Refuse or revoke optional permissions such as location access</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">Policy Updates</h2>
              <p>
                We may update this Privacy Policy from time to time. Updated content will be announced within the app or on this page.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy, please contact us at:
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
          <Link href="/zh/privacy" className="hover:text-primary transition-colors">中文</Link>
        </div>
      </footer>
    </div>
  );
}
