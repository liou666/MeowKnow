import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "使用条款 - 猫知道 MeowKnow",
  description: "猫知道 MeowKnow 使用条款",
};

export default function TermsPage() {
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
          <h1 className="text-3xl font-bold mb-8">使用条款</h1>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-6 text-text-secondary">
            <p className="text-sm">最后更新日期：2025 年 1 月</p>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">接受条款</h2>
              <p>
                欢迎使用"猫知道"应用（以下简称"本应用"）。当您下载、安装或使用本应用，即表示您已阅读、理解并同意遵守本使用条款。如您不同意本条款的任何内容，请停止使用本应用。
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">服务说明</h2>
              <p>
                猫知道是一款用于猫咪品种识别与记录的应用。本应用通过图像分析技术，帮助用户识别猫咪品种，并建立个人猫咪图鉴。
              </p>
              <p>请注意：</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>AI 识别结果仅供参考，无法保证完全准确</li>
                <li>品种资料及养护相关信息仅作为一般性参考，不构成专业兽医或医疗建议</li>
                <li>本应用不应用于任何专业诊断或决策场景</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">用户行为</h2>
              <p>在使用本应用时，您同意遵守以下规则：</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>仅上传您拥有合法使用权的照片或内容</li>
                <li>不将本应用用于任何违法或不当用途</li>
                <li>不尝试对应用进行反向工程、破解、篡改或干扰其正常运行</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">知识产权</h2>
              <p>
                本应用及其相关内容（包括但不限于文字、图片、图标、界面设计、功能结构等）均受相关法律法规保护。未经许可，任何个人或组织不得擅自复制、修改、传播或用于商业用途。
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">免责声明</h2>
              <p>在法律允许的范围内：</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>本应用按"现状"提供，不对识别结果或内容的准确性、完整性作出任何明示或暗示的保证</li>
                <li>AI 识别结果可能存在误差，用户不应将其作为唯一判断依据</li>
                <li>如涉及猫咪健康或养护问题，建议咨询专业兽医或相关专业人士</li>
                <li>因使用或无法使用本应用所产生的任何间接或附带损失，本应用不承担责任</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">条款修改</h2>
              <p>
                我们可能会不时更新本使用条款。如条款发生重大变更，我们将通过应用内提示或其他合理方式进行说明。您在条款更新后继续使用本应用，即表示您接受更新后的条款内容。
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">联系方式</h2>
              <p>
                如您对本使用条款有任何疑问，请通过以下方式联系我们：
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
          <Link href="/terms" className="hover:text-primary transition-colors">English</Link>
        </div>
      </footer>
    </div>
  );
}
