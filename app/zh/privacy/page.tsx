import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "隐私政策 - 猫知道 MeowKnow",
  description: "猫知道 MeowKnow 隐私政策",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-[var(--border-color)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/zh" className="flex items-center gap-2">
              <Image src="/logo.png" alt="猫知道" width={32} height={32} className="rounded-lg" />
              <span className="font-semibold text-lg">猫知道</span>
            </Link>
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">隐私政策</h1>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-6 text-text-secondary">
            <p className="text-sm">最后更新日期：2025 年 1 月</p>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">概述</h2>
              <p>
                猫知道（以下简称"我们"）非常重视您的隐私与个人信息保护。本隐私政策用于说明我们在您使用本应用时，如何收集、使用和保护您的相关信息。
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">信息收集</h2>
              <p>在您使用本应用的过程中，我们可能会收集以下信息：</p>

              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-foreground">1. 照片数据</h3>
                  <p>您拍摄或选择用于猫咪品种识别的照片。</p>
                  <p>这些照片仅用于完成识别功能，默认仅在您的设备本地处理，不会被我们存储或用于其他用途。</p>
                </div>

                <div>
                  <h3 className="font-medium text-foreground">2. 位置信息（可选）</h3>
                  <p>在您明确授权的情况下，我们可能会记录拍摄时的位置信息，用于在应用内展示您的猫咪收集足迹。</p>
                  <p>位置信息为可选权限，您可以随时在系统设置中关闭。</p>
                </div>

                <div>
                  <h3 className="font-medium text-foreground">3. 设备信息</h3>
                  <p>我们可能收集有限的设备信息（如系统版本、设备型号），用于提升应用稳定性和优化用户体验。该信息不用于识别您的个人身份。</p>
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">信息使用</h2>
              <p>我们收集的信息仅用于以下目的：</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>提供猫咪品种识别功能</li>
                <li>记录并展示您的猫咪图鉴与收集进度</li>
                <li>改进应用功能与用户体验</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">数据存储</h2>
              <p>
                您的猫咪图鉴与识别记录将存储在您的设备本地，并通过 Apple 提供的 iCloud 服务在您的设备之间进行同步。
              </p>
              <p>
                同步数据与您的 Apple ID 绑定，我们不会访问、存储或处理您的 iCloud 数据内容，也不会将数据存储在我们自有的服务器上。
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">第三方服务</h2>
              <p>
                为实现部分功能（如图像识别），本应用可能会使用第三方技术服务。
              </p>
              <p>
                在此过程中，相关数据将仅用于完成对应功能，并不会被用于广告或其他商业用途。
              </p>
              <p>
                第三方服务提供方将遵循其各自的隐私政策。
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">您的权利</h2>
              <p>您拥有以下权利：</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>访问和管理您的应用内数据</li>
                <li>通过清除应用数据或卸载应用删除相关信息</li>
                <li>拒绝或撤回位置等可选权限授权</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">政策更新</h2>
              <p>
                我们可能会不时更新本隐私政策。更新后的内容将通过应用内或本页面进行说明。
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">联系我们</h2>
              <p>
                如您对本隐私政策有任何疑问，请通过以下方式联系我们：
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
          <p>© {new Date().getFullYear()} 猫知道 MeowKnow</p>
          <Link href="/privacy" className="hover:text-primary transition-colors">English</Link>
        </div>
      </footer>
    </div>
  );
}
