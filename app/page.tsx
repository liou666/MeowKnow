"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const APP_STORE_LINK = "#";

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
  icon,
  title,
  description,
  highlights,
}: {
  icon: string;
  title: string;
  description: string;
  highlights: string[];
}) {
  const ref = useFadeInOnScroll();
  return (
    <section ref={ref} className="card p-6 sm:p-8 opacity-0">
      <div className="feature-icon w-14 h-14 flex items-center justify-center mb-5 text-3xl">
        {icon}
      </div>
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

function CareDimensionCard({ emoji, title, description }: { emoji: string; title: string; description: string }) {
  return (
    <div className="card p-4 sm:p-5 text-center">
      <div className="text-3xl mb-2">{emoji}</div>
      <h4 className="font-semibold mb-1">{title}</h4>
      <p className="text-sm text-text-secondary">{description}</p>
    </div>
  );
}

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
                AI 智能识别猫咪品种，建立专属于你的猫咪图鉴
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-3 mb-8">
                <span className="badge px-4 py-2 text-sm font-medium flex items-center gap-2">
                  🐱 <AnimatedCounter end={73} suffix="+" /> 品种识别
                </span>
                <span className="badge px-4 py-2 text-sm font-medium flex items-center gap-2">
                  📸 拍照即识别
                </span>
                <span className="badge px-4 py-2 text-sm font-medium flex items-center gap-2">
                  📖 个人猫咪图鉴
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
              icon="📸"
              title="拍张照片，秒知品种"
              description="遇见一只可爱的猫咪？拿起手机拍一张照片，AI 立即识别它的品种。无论是优雅的英国短毛还是活泼的橘猫，都能准确识别。"
              highlights={[
                "实时相机识别",
                "从相册选择照片识别",
                "智能物体分割，突出猫咪主体",
                "支持给识别的猫咪取名字",
                "自动记录拍摄位置",
              ]}
            />
            <FeatureCard
              icon="📖"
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
              icon="🐱"
              title="73+ 品种，完整资料库"
              description="涵盖 73 个猫咪品种的完整资料库。从英国短毛猫到布偶猫，从暹罗猫到缅因猫，每个品种都有详细的介绍和养护建议。"
              highlights={[
                "短毛猫 (27种): 英国短毛猫、美国短毛猫、暹罗猫...",
                "长毛猫 (24种): 布偶猫、缅因猫、波斯猫...",
                "卷毛猫 (6种): 柯尼斯卷毛猫、德文卷毛猫...",
                "特殊品种 (16种): 斯芬克斯猫、孟加拉猫...",
              ]}
            />
            <FeatureCard
              icon="💡"
              title="6 维度养护建议，科学养猫"
              description="针对每个品种提供专业的养护建议，涵盖毛发护理、饮食喂养、运动需求、社交陪伴、健康预防、居住环境 6 大维度。"
              highlights={[
                "品种简介 (200+ 字详细描述)",
                "被毛特征描述",
                "起源地信息",
                "趣味知识",
              ]}
            />
          </div>
        </div>
      </section>

      {/* Care Dimensions Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-primary/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">6 维度养护体系</h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              每个品种都配有专业的养护建议，帮你避免养护误区
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <CareDimensionCard emoji="🪮" title="梳理" description="毛发护理频率与方法" />
            <CareDimensionCard emoji="🍽️" title="饮食" description="喂食建议与营养需求" />
            <CareDimensionCard emoji="🏃" title="运动" description="活动量与玩耍建议" />
            <CareDimensionCard emoji="💕" title="社交" description="性格特点与陪伴需求" />
            <CareDimensionCard emoji="💊" title="健康" description="常见疾病与预防" />
            <CareDimensionCard emoji="🏠" title="环境" description="居住环境要求" />
          </div>
        </div>
      </section>

      {/* Screenshots Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-primary/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">应用预览</h2>
            <p className="text-text-secondary text-lg">简洁直观的界面设计</p>
          </div>

          <div className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 snap-x snap-mandatory">
            {[
              { title: "引导页", desc: "温馨的首次打开体验" },
              { title: "图鉴页面", desc: "收集的猫咪和品种统计" },
              { title: "识别页面", desc: "相机识别界面" },
              { title: "识别结果", desc: "品种信息展示" },
              { title: "品种详情", desc: "完整的养护建议" },
            ].map((item, index) => (
              <div key={index} className="snap-center flex-shrink-0 w-48 sm:w-56">
                <div className="card p-3">
                  <div className="aspect-[9/16] rounded-lg bg-gradient-to-br from-primary-light/20 to-primary/20 flex items-center justify-center mb-3">
                    <div className="text-center">
                      <div className="text-3xl mb-2">📱</div>
                      <p className="text-xs text-text-secondary px-2">截图占位</p>
                    </div>
                  </div>
                  <h4 className="font-medium text-sm mb-1">{item.title}</h4>
                  <p className="text-xs text-text-secondary">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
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
              <a href="#" className="hover:text-primary transition-colors">隐私政策</a>
              <a href="#" className="hover:text-primary transition-colors">使用条款</a>
              <a href="mailto:support@meowknow.app" className="hover:text-primary transition-colors">联系我们</a>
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
