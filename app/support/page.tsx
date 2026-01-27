import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Help & Support - MeowKnow",
  description: "MeowKnow Help & Support",
};

export default function SupportPageEN() {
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
          <h1 className="text-3xl font-bold mb-8">Help & Support</h1>

          <div className="space-y-8">
            {/* Contact Section */}
            <section className="card p-6 sm:p-8">
              <h2 className="text-xl font-semibold mb-4">Contact Us</h2>
              <p className="text-text-secondary mb-4">
                If you have any questions, suggestions, or feedback, feel free to contact us:
              </p>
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

            {/* FAQ Section */}
            <section className="card p-6 sm:p-8">
              <h2 className="text-xl font-semibold mb-6">FAQ</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium mb-2">What if the recognition result is inaccurate?</h3>
                  <p className="text-text-secondary text-sm">
                    Cat breed recognition can be affected by photo clarity, lighting conditions, and shooting angle. We recommend taking clear front-facing photos for better results.
                  </p>
                  <p className="text-text-secondary text-sm mt-1">
                    Recognition results are for reference only and do not constitute professional or authoritative judgment.
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">Where is my data stored?</h3>
                  <p className="text-text-secondary text-sm">
                    Your cat collection and recognition records are stored locally on your device and automatically synced to your other devices via Apple iCloud.
                  </p>
                  <p className="text-text-secondary text-sm mt-1">
                    All data is tied to your Apple ID. We cannot access, view, or read your iCloud data.
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">How do I delete my data?</h3>
                  <p className="text-text-secondary text-sm">
                    You can clear local data within the app and disable iCloud sync for this app in system settings.
                  </p>
                  <p className="text-text-secondary text-sm mt-1">
                    After uninstalling, local data will be deleted. iCloud synced data can be managed and deleted in your system&apos;s iCloud settings.
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">Which cat breeds are supported?</h3>
                  <p className="text-text-secondary text-sm">
                    Currently supports recognition of 70+ common cat breeds, including shorthair, longhair, curly, and some special breeds.
                  </p>
                  <p className="text-text-secondary text-sm mt-1">
                    The breed database will continue to be optimized and updated.
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">Do I need internet to use the app?</h3>
                  <p className="text-text-secondary text-sm">
                    Cat breed recognition requires an internet connection.
                  </p>
                  <p className="text-text-secondary text-sm mt-1">
                    Your collected cat collection and breed information can be browsed offline.
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">Does the app access my location?</h3>
                  <p className="text-text-secondary text-sm">
                    Only with your explicit permission will the app record the location when you take photos, used to display your cat collection footprint within the app.
                  </p>
                  <p className="text-text-secondary text-sm mt-1">
                    You can disable this permission at any time in system settings.
                  </p>
                </div>
              </div>
            </section>

            {/* App Info */}
            <section className="card p-6 sm:p-8">
              <h2 className="text-xl font-semibold mb-4">About the App</h2>
              <div className="space-y-2 text-text-secondary text-sm">
                <p><strong>App Name:</strong> MeowKnow</p>
                <p><strong>System Requirements:</strong> iOS 17.0 or later</p>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-[var(--border-color)]">
        <div className="max-w-6xl mx-auto flex justify-between items-center text-sm text-text-secondary">
          <p>© {new Date().getFullYear()} MeowKnow</p>
          <Link href="/zh/support" className="hover:text-primary transition-colors">中文</Link>
        </div>
      </footer>
    </div>
  );
}
