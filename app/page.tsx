"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const APP_STORE_LINK = "https://apps.apple.com/app/id6758228626";

const AppleIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="2.5">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const CrossIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="2.5">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

function AnimatedCounter({ end, duration = 2000, suffix = "" }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const startTime = Date.now();
          const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(end * easeOut));
            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };
          animate();
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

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

// Line icons for care dimensions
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

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-[var(--border-color)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Image src="/logo.png" alt="猫知道" width={32} height={32} className="rounded-lg" />
              <span className="font-semibold text-lg">猫知道</span>
            </div>
            <a
              href={APP_STORE_LINK}
              className="btn-primary px-4 py-2 rounded-full text-white text-sm font-medium flex items-center gap-2"
            >
              <AppleIcon />
              <span className="hidden sm:inline">下载应用</span>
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
                <span className="gradient-text">猫知道</span>
                <br />
                <span className="text-foreground">遇见每一只猫，认识它是谁</span>
              </h1>
              <p className="text-lg sm:text-xl text-text-secondary mb-8 leading-relaxed">
                拍照识别猫咪品种，收集你的专属猫咪图鉴
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-3 mb-8">
                <span className="badge px-4 py-2 text-sm font-medium flex items-center gap-2">
                   70+ 种常见品种
                </span>
                <span className="badge px-4 py-2 text-sm font-medium flex items-center gap-2">
                  📸 拍照识别
                </span>
                <span className="badge px-4 py-2 text-sm font-medium flex items-center gap-2">
                  ☁️ iCloud 自动同步
                </span>
              </div>

              <a
                href={APP_STORE_LINK}
                className="btn-primary inline-flex items-center gap-3 px-8 py-4 rounded-full text-white font-semibold text-lg"
              >
                <AppleIcon />
                App Store 下载
              </a>
              <p className="mt-4 text-sm text-text-secondary">iOS 17.0 及以上版本</p>
            </div>

            <div className="relative">
              <div className="float-animation">
                <div className="card p-4 sm:p-6 max-w-sm mx-auto">
                  <div className="aspect-[9/16] rounded-xl bg-gradient-to-br from-primary-light/20 to-primary/20 flex items-center justify-center">
                    <div className="text-center p-6">
                      <div className="text-6xl mb-4">🐱</div>
                      <p className="text-text-secondary text-sm">应用截图占位</p>
                      <p className="text-text-secondary text-xs mt-2">请替换为实际应用截图</p>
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
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">核心功能</h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              从识别到收集，从了解到养护，猫知道陪你探索猫咪世界
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
            <FeatureCard
              title="拍张照片，快速识别品种"
              description="遇见一只可爱的猫咪？拿起手机拍一张照片，AI 帮你识别它的品种。支持英国短毛、布偶、橘猫等 70+ 品种，清晰正面照识别效果更佳。"
              highlights={[
                "实时相机识别",
                "从相册选择照片识别",
                "智能物体分割，突出猫咪主体",
                "支持给识别的猫咪取名字",
                "可选记录拍摄地点",
              ]}
            />
            <FeatureCard
              title="建立你的猫咪图鉴"
              description="每一只遇见的猫，都成为你故事的一部分。收集不同品种的猫咪，解锁品种图鉴，查看你的收集足迹遍布了哪些城市。"
              highlights={[
                "按品种分类展示收集",
                "统计已解锁品种数量",
                "记录遇见猫咪的城市分布",
                "查看每只猫咪的详细信息",
              ]}
            />
            <FeatureCard
              title="70+ 品种资料库"
              description="收录 70 个常见猫咪品种的基本信息，包括品种简介、被毛特征、起源地等，方便你了解遇见的每一只猫。"
              highlights={[
                "短毛猫 (27种): 英国短毛猫、美国短毛猫、暹罗猫...",
                "长毛猫 (24种): 布偶猫、缅因猫、波斯猫...",
                "卷毛猫 (6种): 柯尼斯卷毛猫、德文卷毛猫...",
                "特殊品种 (16种): 斯芬克斯猫、孟加拉猫...",
              ]}
            />
            <FeatureCard
              title="品种资料与养护要点"
              description="每个品种都配有基本资料和养护参考，帮助你更好地了解和照顾猫咪。"
              highlights={[
                "品种简介与被毛特征",
                "起源地与趣味知识",
                "6 维度养护参考（梳理、饮食、运动等）",
              ]}
            />
          </div>
        </div>
      </section>

      {/* Care Dimensions Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-primary/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">6 维度养护参考</h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              每个品种都整理了养护相关信息，供你参考
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <CareDimensionCard icon={CareIcons.grooming} title="梳理" description="毛发护理频率与方法" />
            <CareDimensionCard icon={CareIcons.diet} title="饮食" description="喂食建议与营养需求" />
            <CareDimensionCard icon={CareIcons.exercise} title="运动" description="活动量与玩耍建议" />
            <CareDimensionCard icon={CareIcons.social} title="社交" description="性格特点与陪伴需求" />
            <CareDimensionCard icon={CareIcons.health} title="健康" description="常见疾病与预防" />
            <CareDimensionCard icon={CareIcons.environment} title="环境" description="居住环境要求" />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      {/* <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">铲屎官们都在用</h2>
            <p className="text-text-secondary text-lg">来自用户的真实评价</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "小橘子铲屎官", review: "每次在街上遇到猫都要拍一张，现在已经收集了 15 个品种了！太有成就感了～", rating: 5 },
              { name: "猫奴一枚", review: "养护建议很专业，特别是针对我家布偶的毛发护理，避免了很多坑。", rating: 5 },
              { name: "云吸猫用户", review: "作为没有养猫的人，用这个 app 记录遇到的每一只猫咪，也是一种幸福。", rating: 5 },
            ].map((item, index) => (
              <div key={index} className="card p-6">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <span key={i} className="text-primary">★</span>
                  ))}
                </div>
                <p className="text-text-secondary mb-4 leading-relaxed">&ldquo;{item.review}&rdquo;</p>
                <p className="font-medium text-sm">— {item.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Value Proposition Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-12 text-center">为什么选择猫知道</h2>
          <div className="grid sm:grid-cols-2 gap-8 sm:gap-10">
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">不是一次识别，而是持续收集</h3>
              <p className="text-text-secondary">每一次遇见，都会成为你的猫咪图鉴的一部分。</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">不只是品种名字，而是完整了解</h3>
              <p className="text-text-secondary">查看每个品种的基本资料与养护参考，慢慢认识它。</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">数据只属于你</h3>
              <p className="text-text-secondary">所有记录保存在本地，并通过 iCloud 自动同步。</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">简单、安静、不打扰</h3>
              <p className="text-text-secondary">界面简洁，专注识别与收集体验。</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="card p-8 sm:p-12 text-center bg-gradient-to-br from-primary-light/10 to-primary/10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
              开始你的猫咪收集之旅
            </h2>
            <p className="text-text-secondary text-lg mb-8">
              每一只遇见的猫，都值得被记住
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={APP_STORE_LINK}
                className="btn-primary inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-white font-semibold text-lg"
              >
                <AppleIcon />
                App Store 下载
              </a>
              <a
                href="#features"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-[var(--border-color)] font-semibold text-lg hover:bg-card-bg transition-colors"
              >
                了解更多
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
              <Image src="/logo.png" alt="猫知道" width={32} height={32} className="rounded-lg" />
              <span className="font-semibold">猫知道 MeowKnow</span>
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-sm text-text-secondary">
              <Link href="/privacy" className="hover:text-primary transition-colors">隐私政策</Link>
              <Link href="/terms" className="hover:text-primary transition-colors">使用条款</Link>
              <Link href="/support" className="hover:text-primary transition-colors">帮助与支持</Link>
            </div>

            <p className="text-sm text-text-secondary">
              © {new Date().getFullYear()} 猫知道
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
