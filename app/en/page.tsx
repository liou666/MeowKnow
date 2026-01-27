"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

const APP_STORE_LINK = "https://apps.apple.com/app/id6758228626";

const AppleIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
  </svg>
);

function useFadeInOnScroll() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return ref;
}

function FeatureCard({
  title,
  description,
  highlights,
}: {
  title: string;
  description: string;
  highlights: string[];
}) {
  const ref = useFadeInOnScroll();
  return (
    <section ref={ref} className="card p-6 sm:p-8 opacity-0">
      <h3 className="text-xl sm:text-2xl font-semibold mb-3">{title}</h3>
      <p className="text-text-secondary mb-5 leading-relaxed">{description}</p>
      <ul className="space-y-2">
        {highlights.map((item, index) => (
          <li key={index} className="flex items-center gap-2 text-sm text-text-secondary">
            <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

function CareDimensionCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="card p-4 sm:p-5 text-center">
      <div className="w-8 h-8 mx-auto mb-2 text-primary">{icon}</div>
      <h4 className="font-semibold mb-1">{title}</h4>
      <p className="text-sm text-text-secondary">{description}</p>
    </div>
  );
}

const CareIcons = {
  grooming: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20h16M4 20v-4a2 2 0 012-2h12a2 2 0 012 2v4M8 14V6a2 2 0 012-2h4a2 2 0 012 2v8" />
    </svg>
  ),
  diet: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8a6 6 0 00-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" />
    </svg>
  ),
  exercise: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  ),
  social: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
    </svg>
  ),
  health: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  ),
  environment: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
      <polyline points="9,22 9,12 15,12 15,22" />
    </svg>
  ),
};

export default function HomeEN() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-[var(--border-color)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Image src="/logo.png" alt="MeowKnow" width={42} height={42} className="rounded-lg" />
              <span className="font-semibold text-lg">MeowKnow</span>
            </div>
            <a
              href={APP_STORE_LINK}
              className="btn-primary px-4 py-2 rounded-full text-white text-sm font-medium flex items-center gap-2"
            >
              <AppleIcon />
              <span className="hidden sm:inline">Download</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6">
                <span className="gradient-text">MeowKnow</span>
                <br />
                <span className="text-foreground">Every cat you meet, discover who they are</span>
              </h1>
              <p className="text-lg sm:text-xl text-text-secondary mb-8 leading-relaxed">
                Identify cat breeds with photos, build your personal cat collection
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-3 mb-8">
                <span className="badge px-4 py-2 text-sm font-medium flex items-center gap-2">
                  70+ Common Breeds
                </span>
                <span className="badge px-4 py-2 text-sm font-medium flex items-center gap-2">
                  📸 Photo Recognition
                </span>
                <span className="badge px-4 py-2 text-sm font-medium flex items-center gap-2">
                  ☁️ iCloud Sync
                </span>
              </div>

              <a
                href={APP_STORE_LINK}
                className="btn-primary inline-flex items-center gap-3 px-8 py-4 rounded-full text-white font-semibold text-lg"
              >
                <AppleIcon />
                Download on App Store
              </a>
              <p className="mt-4 text-sm text-text-secondary">Requires iOS 17.0 or later</p>
            </div>

            <div className="relative">
              <div className="float-animation">
                <div className="card p-4 sm:p-6 max-w-sm mx-auto">
                  <div className="aspect-[9/16] rounded-xl bg-gradient-to-br from-primary-light/20 to-primary/20 flex items-center justify-center">
                    <div className="text-center p-6">
                      <div className="text-6xl mb-4">🐱</div>
                      <p className="text-text-secondary text-sm">App Screenshot</p>
                      <p className="text-text-secondary text-xs mt-2">Replace with actual screenshot</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary-light/10 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider max-w-4xl mx-auto" />

      {/* Features Section */}
      <section id="features" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">Key Features</h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              From recognition to collection, from learning to care tips
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
            <FeatureCard
              title="Snap a Photo, Identify the Breed"
              description="Met a cute cat? Take a photo and let AI identify its breed. Supports 70+ breeds including British Shorthair, Ragdoll, and more. Clear front-facing photos work best."
              highlights={[
                "Real-time camera recognition",
                "Select photos from library",
                "Smart object segmentation",
                "Name the cats you meet",
                "Optional location tagging",
              ]}
            />
            <FeatureCard
              title="Build Your Cat Collection"
              description="Every cat you meet becomes part of your story. Collect different breeds, unlock your cat encyclopedia, and see which cities you've encountered cats in."
              highlights={[
                "Browse by breed category",
                "Track unlocked breeds",
                "View city distribution",
                "See details of each cat",
              ]}
            />
            <FeatureCard
              title="70+ Breed Database"
              description="Access information on 70 common cat breeds, including breed profiles, coat characteristics, and origins."
              highlights={[
                "Shorthair (27): British Shorthair, American Shorthair, Siamese...",
                "Longhair (24): Ragdoll, Maine Coon, Persian...",
                "Curly (6): Cornish Rex, Devon Rex...",
                "Special (16): Sphynx, Bengal...",
              ]}
            />
            <FeatureCard
              title="Breed Info & Care Tips"
              description="Each breed comes with basic information and care references to help you better understand and care for cats."
              highlights={[
                "Breed profile & coat features",
                "Origin & fun facts",
                "6-dimension care tips (grooming, diet, exercise, etc.)",
              ]}
            />
          </div>
        </div>
      </section>

      {/* Care Dimensions Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-primary/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">6-Dimension Care Guide</h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              Care information organized across six key dimensions for each breed
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <CareDimensionCard icon={CareIcons.grooming} title="Grooming" description="Coat care frequency & methods" />
            <CareDimensionCard icon={CareIcons.diet} title="Diet" description="Feeding tips & nutrition" />
            <CareDimensionCard icon={CareIcons.exercise} title="Exercise" description="Activity & play needs" />
            <CareDimensionCard icon={CareIcons.social} title="Social" description="Personality & companionship" />
            <CareDimensionCard icon={CareIcons.health} title="Health" description="Common issues & prevention" />
            <CareDimensionCard icon={CareIcons.environment} title="Environment" description="Living space requirements" />
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-12 text-center">Why MeowKnow</h2>
          <div className="grid sm:grid-cols-2 gap-8 sm:gap-10">
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">Not just recognition, but collection</h3>
              <p className="text-text-secondary">Every encounter becomes part of your personal cat collection.</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">More than a name, a full understanding</h3>
              <p className="text-text-secondary">Explore breed profiles and care tips to truly know each cat.</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">Your data stays yours</h3>
              <p className="text-text-secondary">All records stored locally and synced via iCloud.</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">Simple, quiet, focused</h3>
              <p className="text-text-secondary">Clean interface, focused on recognition and collection.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="card p-8 sm:p-12 text-center bg-gradient-to-br from-primary-light/10 to-primary/10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
              Start Your Cat Collection Journey
            </h2>
            <p className="text-text-secondary text-lg mb-8">
              Every cat you meet deserves to be remembered
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={APP_STORE_LINK}
                className="btn-primary inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-white font-semibold text-lg"
              >
                <AppleIcon />
                Download on App Store
              </a>
              <a
                href="#features"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-[var(--border-color)] font-semibold text-lg hover:bg-card-bg transition-colors"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-[var(--border-color)]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <Image src="/logo.png" alt="MeowKnow" width={42} height={42} className="rounded-lg" />
              <span className="font-semibold">MeowKnow</span>
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-sm text-text-secondary">
              <Link href="/en/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <Link href="/en/terms" className="hover:text-primary transition-colors">Terms of Use</Link>
              <Link href="/en/support" className="hover:text-primary transition-colors">Support</Link>
              <span className="text-border-color">|</span>
              <Link href="/" className="hover:text-primary transition-colors">中文</Link>
            </div>

            <p className="text-sm text-text-secondary">
              © {new Date().getFullYear()} MeowKnow
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
