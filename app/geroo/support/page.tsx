import type { Metadata } from "next";
import Link from "next/link";

const supportEmail = "support@baitengfei.com";
const title = "格噜技术支持 · Geroo Support";
const description = "联系格噜技术支持，查看 iPad 屏幕使用时间设置、家长 iPhone 配对和恢复会员的方法。";
const linkStyle = "font-medium text-blue-800 underline underline-offset-2";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/geroo/support/" },
  openGraph: { title, description, url: "/geroo/support/" },
  twitter: { title, description },
};

export default function GerooSupportPage() {
  return (
    <article className="break-words pb-10">
      <header>
        <nav aria-label="格噜页面" className="flex flex-wrap gap-x-5 gap-y-2 pb-6 text-sm">
          <Link href="/products/geroo/" className={linkStyle}>格噜介绍</Link>
          <Link href="/geroo/" className={linkStyle}>隐私政策</Link>
          <a href="#english" className={linkStyle} lang="en">English</a>
        </nav>
        <h1 className="text-3xl font-semibold sm:text-4xl">格噜技术支持</h1>
        <p className="!text-left">
          遇到使用问题，或有功能建议，欢迎发邮件给白腾飞。请附上设备型号、系统版本、格噜版本，以及问题出现时你在做什么。
        </p>
        <a className={linkStyle} href={`mailto:${supportEmail}`}>{supportEmail}</a>
      </header>

      <section className="mt-4">
        <h2>常见问题</h2>
        <h3 className="font-semibold">怎么在 iPad 上设置使用和休息时长？</h3>
        <p className="!text-left">
          打开格噜，连点小屋左上角图标三次，进入「家长设置」。在「屏幕时间管理」里先配置权限，再选择要管理的 App、类别或网站。设好「累计使用」和「休息」的时长，点「开启时间控制」。
        </p>
        <h3 className="font-semibold">家长 iPhone 怎么连接 iPad？</h3>
        <p className="!text-left">
          确认两台设备登录同一个 iCloud 账号并已解锁格噜会员。在 iPad 的家长设置里点「扫码连接」，再用 iPhone 上的格噜扫描显示的二维码。
        </p>
        <h3 className="font-semibold">远程操作暂时没生效怎么办？</h3>
        <p className="!text-left">
          先确认两台设备都能联网。在 iPad 的系统设置中允许格噜通知，然后打开 iPad 上的格噜，让它同步家长指令。
        </p>
        <h3 className="font-semibold">已经订阅，为什么还显示未开通？</h3>
        <p className="!text-left">
          确认 App Store 当前登录的是购买时使用的 Apple 账号，再在格噜会员页选择「恢复购买」。
        </p>
      </section>

      <section id="english" lang="en" className="mt-10 scroll-mt-6 border-t border-stone-200 pt-5">
        <h2>Geroo Support</h2>
        <p className="!text-left">
          For help or feedback, email Tengfei Bai at <a className={linkStyle} href={`mailto:${supportEmail}`}>{supportEmail}</a>. Include your device model, OS version, Geroo version, and what you were doing when the problem occurred.
        </p>
        <h3 className="font-semibold">Set up screen time on iPad</h3>
        <p className="!text-left">
          Open Geroo and tap the icon in the top-left corner three times to open Parent Settings. Allow Screen Time access, choose the apps, categories, or websites to manage, set the screen time and break lengths, and turn on Screen Time limits.
        </p>
        <h3 className="font-semibold">Pair your iPhone with your iPad</h3>
        <p className="!text-left">
          Use the same iCloud account on both devices and make sure Geroo Membership is active. Open the pairing screen in Parent Settings on iPad, then scan its QR code with Geroo on iPhone.
        </p>
        <h3 className="font-semibold">A remote action hasn’t reached the iPad</h3>
        <p className="!text-left">
          Check that both devices are online. Allow Geroo notifications in iPad Settings and open Geroo on the iPad to sync.
        </p>
        <h3 className="font-semibold">Restore your membership</h3>
        <p className="!text-left">
          Sign in to the App Store with the Apple Account used for the subscription, then choose Restore Purchases in Geroo.
        </p>
      </section>
    </article>
  );
}
