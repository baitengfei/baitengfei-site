// app/layout.tsx
import type { Metadata } from "next";
import RootLayout from "./RootLayout"; // 导入客户端组件

const baseUrl = "https://baitengfei.com";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "TENGFEI BAI 白腾飞 - Product Builder",
    template: "%s | 白腾飞",
  },
  description: "Product manager and builder with a background in smart devices, AI, and robotics.",
  keywords: "独立开发者，AI 产品经理，人工智能，机器人，宝宝时刻，小游戏，room escape, ai product, ai developer",
  authors: [{ name: "白腾飞", url: baseUrl }],
  creator: "白腾飞",
  alternates: {
    canonical: baseUrl,
  },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: baseUrl,
    siteName: "白腾飞的个人博客",
    title: "TENGFEI BAI 白腾飞 - Product Builder",
    description: "Product manager and builder with a background in smart devices, AI, and robotics.",
    images: [
      {
        url: "/og-product-builder.png",
        width: 1200,
        height: 630,
        alt: "TENGFEI BAI 白腾飞 - Product Builder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TENGFEI BAI 白腾飞 - Product Builder",
    description: "Product manager and builder with a background in smart devices, AI, and robotics.",
    images: ["/og-product-builder.png"],
    creator: "@baitengfei",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootLayout>{children}</RootLayout>; // 渲染客户端组件
}
