import { getFilteredPostsData } from '../lib/posts';
import PostsList from '../components/PostsList';
import Breadcrumb from "../components/Breadcrumb";
import type { Metadata } from "next";
import Link from "next/link";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "我的产品",
  description: "白腾飞开发的 App、网页应用和硬件产品。",
  alternates: { canonical: "https://baitengfei.com/products/" },
  openGraph: {
    type: "website",
    url: "https://baitengfei.com/products/",
    title: "我的产品 | 白腾飞",
    description: "白腾飞开发的 App、网页应用和硬件产品。",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "白腾飞的产品" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "我的产品 | 白腾飞",
    description: "白腾飞开发的 App、网页应用和硬件产品。",
    images: ["/og-image.png"],
  },
};

export default async function MyProductsPage() {
  const productsPosts = getFilteredPostsData('app');

  return (
    <div>
      <Breadcrumb currentPage="我的产品" />
      <Link
        href="/products/geroo/"
        className="mx-auto mb-6 block max-w-[700px] rounded-lg border border-stone-200 bg-white px-6 py-5 hover:border-stone-400"
      >
        <h2 className="!pt-0 text-xl font-medium">格噜</h2>
        <p className="!mb-0 !text-left">在 iPad 上设定使用和休息时长，也能用 iPhone 远程管理。</p>
      </Link>
      <PostsList posts={productsPosts} />
    </div>
  );
}
