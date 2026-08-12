// RootLayout.tsx - 改为服务端组件，去掉 "use client"
import Image from "next/image";
import UmamiScript from "./lib/UmamiScript";
import "./globals.css";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>
        <main className="max-w-[900px] pt-[60px] mx-auto px-4">
          {children}
        </main>

        <footer className="site-footer">
          <p>Copyright &copy; baitengfei.com</p>
          <div>
            <div className="site-footer-links">
              <a
                href="https://beian.miit.gov.cn"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-gray-600"
              >
                京ICP备2025156648号-1
              </a>
              <Image
                src="/备案图标.png"
                alt="备案图标"
                width={15}
                height={15}
                className="object-cover"
              />
              <a
                href="https://beian.mps.gov.cn/#/query/webSearch?code=11010502056264"
                rel="noreferrer"
                target="_blank"
                className="text-xs text-gray-600"
              >
                京公网安备11010502056264
              </a>
            </div>
          </div>
        </footer>

        {/* Umami 数据统计 */}
        <UmamiScript />
      </body>
    </html>
  );
}
