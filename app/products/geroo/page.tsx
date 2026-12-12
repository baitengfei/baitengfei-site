import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const title = "格噜 · Geroo";
const description =
  "和孩子约好每轮 iPad 用多久、休息多久。时间到了，格噜会提醒孩子休息。会员配对后，家长也能用 iPhone 远程管理。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/products/geroo/" },
  openGraph: {
    title,
    description,
    url: "/products/geroo/",
    images: [{ url: "/images/geroo/ipad-room.jpg", width: 1440, height: 1080 }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/geroo/ipad-room.jpg"] },
};

const linkStyle = "text-sm font-medium text-stone-700 underline underline-offset-4 hover:text-stone-950";

export default function GerooProductPage() {
  return (
    <article className="!max-w-[860px] break-words pb-12 text-stone-900">
      <header>
        <nav aria-label="格噜页面" className="flex flex-wrap items-center gap-x-6 gap-y-2 pb-9">
          <Link href="/products/" className={linkStyle}>我的产品</Link>
          <Link href="/geroo/support/" className={linkStyle}>技术支持</Link>
          <Link href="/geroo/" className={linkStyle}>隐私政策</Link>
          <a href="#english" className={linkStyle} lang="en">English</a>
        </nav>
        <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl">格噜 <small className="text-2xl font-medium text-stone-500 sm:text-3xl">Geroo</small></h1>
        <p className="!mb-3 !mt-6 !text-left !text-xl !font-semibold !leading-relaxed sm:!text-2xl">
          孩子看 iPad 停不下来？
        </p>
        <p className="!mt-0 max-w-[34em] !text-left !leading-relaxed">
          先和孩子约好每轮用多久、休息多久。时间到了，格噜会提醒孩子休息。
        </p>
      </header>
      <Image
        src="/images/geroo/ipad-room.jpg"
        alt="格噜站在 iPad 上的小屋里，旁边是打开的冰箱和红色沙发"
        width={1440}
        height={1080}
        sizes="(max-width: 900px) 100vw, 860px"
        priority
        className="mt-6 h-auto w-full rounded-3xl border border-stone-200 shadow-sm"
      />

      <section className="mt-12 grid items-center gap-6 sm:mt-16 sm:grid-cols-[1fr_208px] sm:gap-12">
        <div>
          <h2 className="before:hidden !block !pt-0 text-2xl font-semibold !leading-tight">家长不在身边，也能用 iPhone 管理</h2>
          <p className="!text-left">
            开通格噜会员并配对后，家长可以查看 iPad 本轮的剩余时间、调整时长，远程开始休息或恢复使用。两台设备需登录同一 iCloud 账号。
          </p>
          <h2 className="before:hidden !block !pt-6 text-2xl font-semibold !leading-tight">先在 iPad 上设好节奏</h2>
          <p className="!text-left">
            在家长设置里选好要管理的 App、类别或网站，再设定每轮使用和休息时长。获得屏幕使用时间授权后，格噜可在休息时暂时限制所选项目。本机时间管理和小屋互动可免费使用。
          </p>
        </div>
        <Image
          src="/images/geroo/iphone-parent-controls.jpg"
          alt="格噜 iPhone 家长控制界面，显示本轮剩余时间、休息提示和时长设置"
          width={423}
          height={920}
          sizes="(max-width: 640px) 192px, 208px"
          className="mx-auto h-auto w-48 rounded-[1.75rem] border border-stone-200 shadow-sm sm:w-52"
        />
      </section>

      <section id="english" lang="en" className="mt-12 scroll-mt-6 border-t border-stone-200 pt-8">
        <h2 className="before:hidden !block !pt-0 text-2xl font-semibold !leading-tight">Geroo for iPad and iPhone</h2>
        <p className="max-w-[44em] !text-left">
          Agree on screen time and breaks with your child. On iPad, Geroo reminds them when it’s time for a break and can pause selected apps, categories, or websites once you grant Screen Time access.
        </p>
        <p className="max-w-[44em] !text-left">
          With a Geroo membership and paired devices, you can check time left, change time limits, and start or end a break from your iPhone, even when you’re away. Both devices need to use the same iCloud account. On-device time controls and room activities on iPad are free.
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/geroo/support/#english" className={linkStyle}>Support</Link>
          <Link href="/geroo/#english" className={linkStyle}>Privacy policy</Link>
        </div>
      </section>
    </article>
  );
}
