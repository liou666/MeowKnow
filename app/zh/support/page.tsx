import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "帮助与支持 - 猫知道 MeowKnow",
  description: "猫知道 MeowKnow 帮助与支持",
};

export default function SupportPage() {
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
          <h1 className="text-3xl font-bold mb-8">帮助与支持</h1>

          <div className="space-y-8">
            {/* Contact Section */}
            <section className="card p-6 sm:p-8">
              <h2 className="text-xl font-semibold mb-4">联系我们</h2>
              <p className="text-text-secondary mb-4">
                如果您在使用过程中有任何问题、建议或反馈，欢迎通过以下方式联系我们：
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
              <h2 className="text-xl font-semibold mb-6">常见问题</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium mb-2">识别结果不准确怎么办？</h3>
                  <p className="text-text-secondary text-sm">
                    猫咪品种识别结果会受到照片清晰度、光线条件、拍摄角度等因素影响。建议拍摄清晰的正面照片以获得更好的识别效果。
                  </p>
                  <p className="text-text-secondary text-sm mt-1">
                    识别结果仅供参考，不构成专业或权威判断。
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">我的数据存储在哪里？</h3>
                  <p className="text-text-secondary text-sm">
                    您的猫咪图鉴与识别记录会存储在您的设备本地，并通过 Apple iCloud 自动同步到您的其他设备。
                  </p>
                  <p className="text-text-secondary text-sm mt-1">
                    所有数据均与您的 Apple ID 绑定，我们无法访问、查看或读取您的 iCloud 数据内容。
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">如何删除我的数据？</h3>
                  <p className="text-text-secondary text-sm">
                    您可以在应用内清除本地数据，并在系统设置中关闭本应用的 iCloud 同步。
                  </p>
                  <p className="text-text-secondary text-sm mt-1">
                    卸载应用后，本地数据将被删除；iCloud 中的同步数据可由您在系统的 iCloud 设置中进行管理和删除。
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">支持哪些猫咪品种？</h3>
                  <p className="text-text-secondary text-sm">
                    目前支持 70+ 种常见猫咪品种的识别，涵盖短毛猫、长毛猫、卷毛猫及部分特殊品种。
                  </p>
                  <p className="text-text-secondary text-sm mt-1">
                    品种库将持续优化与更新。
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">需要联网才能使用吗？</h3>
                  <p className="text-text-secondary text-sm">
                    猫咪品种识别功能需要联网使用。
                  </p>
                  <p className="text-text-secondary text-sm mt-1">
                    已收集的猫咪图鉴内容及品种资料可在离线状态下浏览。
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">应用是否会获取我的位置信息？</h3>
                  <p className="text-text-secondary text-sm">
                    仅在您明确授权的情况下，应用才会记录拍摄时的位置信息，用于在应用内展示您的猫咪收集足迹。
                  </p>
                  <p className="text-text-secondary text-sm mt-1">
                    您可以随时在系统设置中关闭该权限。
                  </p>
                </div>
              </div>
            </section>

            {/* App Info */}
            <section className="card p-6 sm:p-8">
              <h2 className="text-xl font-semibold mb-4">关于应用</h2>
              <div className="space-y-2 text-text-secondary text-sm">
                <p><strong>应用名称：</strong>猫知道 MeowKnow</p>
                <p><strong>系统要求：</strong>iOS 17.0 及以上版本</p>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-[var(--border-color)]">
        <div className="max-w-6xl mx-auto flex justify-between items-center text-sm text-text-secondary">
          <p>© {new Date().getFullYear()} 猫知道 MeowKnow</p>
          <Link href="/support" className="hover:text-primary transition-colors">English</Link>
        </div>
      </footer>
    </div>
  );
}
