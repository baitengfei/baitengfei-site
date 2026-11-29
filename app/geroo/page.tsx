import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "格噜隐私政策 · Geroo Privacy Policy",
  description: "格噜在 iPhone 和 iPad 上如何处理信息，以及如何撤回授权、解除配对和申请删除数据。",
  alternates: { canonical: "/geroo/" },
};

const support = "support@baitengfei.com";
const linkStyle = "text-blue-800 underline underline-offset-2";

export default function GerooPrivacyPage() {
  return (
    <article className="break-words">
      <header>
        <h1 className="text-3xl font-semibold">格噜隐私政策</h1>
        <p><time dateTime="2026-11-29">2026 年 11 月 29 日</time>起生效</p>
        <a className={linkStyle} href="#english" lang="en">Read in English</a>
      </header>

      <section>
        <h2>适用范围与联系方式</h2>
        <p>
          本政策适用于白腾飞提供的格噜（Geroo）iPhone 和 iPad 应用。个人信息处理者和儿童个人信息保护联系人为白腾飞。
          如需咨询、投诉或行使隐私权利，请邮件联系 <a className={linkStyle} href={`mailto:${support}`}>{support}</a>。
          格噜无需注册独立账号，也不会索取您的 Apple 账户密码。
        </p>
      </section>

      <section>
        <h2>格噜如何使用信息</h2>
        <h3 className="font-semibold">iPad 本机时间控制和互动</h3>
        <p>
          在您授予屏幕使用时间权限并选择管理范围后，iPad 通过 Apple 的系统框架取得所选 App、类别和网站对应的系统令牌，
          在设备端保存和执行时间设置、休息安排及限制状态，并记录本轮累计使用时长和剩余时间。
          管理范围的令牌、具体 App 或网站的使用历史不会通过格噜同步给家长手机。
          家长 PIN 以加盐摘要保存在 iPad 的设备钥匙串中。
        </p>
        <h3 className="font-semibold">设备端语音复述</h3>
        <p>
          主动使用「和格噜说话」时，格噜会请求麦克风和语音识别权限。每次录音最长 30 秒，暂存在设备上，
          只用于本机普通话识别和复述。识别文字用于当次复述，不保存为记录。
          格噜不上传录音或识别文字，也不使用云端语音识别。
          复述完成、取消或发生可处理的错误时，应用会清理临时录音。
          关闭麦克风或语音识别权限后，您仍可使用其他功能。
        </p>
        <h3 className="font-semibold">家长手机配对和远程管理</h3>
        <p>
          远程功能由您选择开启，要求 iPhone 和 iPad 登录同一 iCloud 账户。
          iPhone 相机用于读取配对二维码。格噜只使用识别到的二维码内容，不保存或上传取景画面。
          为绑定设备、执行指令并反馈结果，格噜在您的 iCloud 私有 CloudKit 数据库中处理设备显示名称、
          应用生成的设备及配对标识、配对码和授权凭据，以及时间控制设置、当前轮次的汇总时长与休息状态、
          家长指令和执行结果、通知授权状态及相关时间。
          显示名称可能含有姓名，您可以使用不包含真实姓名的设备名称。
        </p>
        <p>
          格噜使用 Apple 推送向 iPad 提示有新指令，或唤醒应用同步。关闭通知提醒可能影响后台指令的送达时机。
          云端同步的数据通过同一 iCloud 账户下的授权设备访问。开发者无法通过 CloudKit 开发者后台查看您的私有记录。
        </p>
        <h3 className="font-semibold">会员购买与恢复</h3>
        <p>
          Apple App Store 处理付款、续订和退款。格噜通过 StoreKit 读取商品、已验证的交易和有效权益状态，
          用于解锁会员、恢复购买或更新到期状态。开发者不接收银行卡资料，也不把交易凭据发送到自建服务器。
        </p>
        <h3 className="font-semibold">诊断和技术支持</h3>
        <p>
          格噜在设备上保留有限数量的近期诊断，可能包括版本、时间、同步和执行状态、用量摘要、标识及错误信息。
          应用不会自动向开发者上传这些诊断。您可以在「帮助与诊断」查看、复制或清空应用内的记录。
          当您主动邮件联系我们时，我们会收到您的邮箱地址、来信和您选择提供的附件或诊断，仅用于处理问题和权利请求。
          请勿发送 PIN、配对二维码、Apple 账户密码或儿童录音。
        </p>
      </section>

      <section>
        <h2>存储、共享和保留</h2>
        <p>
          本机配置和运行状态保存在设备上，用于持续执行您设定的时间计划。
          格噜使用系统权限、设备钥匙串、配对凭据和 iCloud 私有数据库来限制相应数据的访问。
          App 未集成广告、行为分析或跨应用跟踪 SDK。我们不出售个人信息，也不将上述应用数据用于定向广告。
        </p>
        <p>
          Apple 提供 CloudKit、推送和 App Store 服务，分别用于同步、送达指令通知和处理购买。
          iCloud 数据由适用于账户所在地区的 iCloud 服务运营方处理。中国大陆的 iCloud 由云上贵州运营。
          存储和处理地区取决于账户地区和运营方的服务条款。
          请参阅 <a className={linkStyle} href="https://www.apple.com/legal/privacy/szh/">Apple 隐私政策</a>、
          <a className={linkStyle} href="https://support.apple.com/zh-cn/111754">中国大陆 iCloud 说明</a>和
          <a className={linkStyle} href="https://www.icloud.com.cn/gcbd-privacy-policy/">云上贵州隐私政策</a>。
          我们仅为所列功能使用这些服务，并要求接收格噜个人信息的服务提供方依照适用条款提供与本政策相当的保护。
          在适用法律要求时，我们会履行关于第三方处理或跨境提供信息的告知和同意义务。
        </p>
        <p>
          配对码有效期为 10 分钟。配对码或指令到期表示其失效，相应记录不会按该有效期自动删除。
          配对期间云端保留当前同步状态和最多 100 条近期指令及其回执。
          成功解除配对后，格噜会撤销授权，清除相应的指令、回执和同步快照。
          本机时间设置继续保留。部分设备和配对标识、撤销记录以及最后的唤醒记录仍可能保留在私有 iCloud 数据库中。
          支持邮件及附件保留至处理完成和必要复核结束，法律要求继续保留的除外。
        </p>
      </section>

      <section>
        <h2>您的选择与权利</h2>
        <ul className="pl-5">
          <li>您可以在 iPhone 或 iPad 的系统设置中撤回麦克风、语音识别、相机、通知或屏幕使用时间权限。撤回后，相应功能可能不可用。</li>
          <li>
            停用远程管理时，请在格噜内解除配对并撤销权限。删除应用不会同时删除 iCloud 数据。
            如果 iCloud 储存空间中列出了格噜，可使用系统提供的选项管理或删除相应数据。
            可参考 <a className={linkStyle} href="https://support.apple.com/zh-cn/guide/icloud/mm62d92d6b3e/icloud">Apple 的第三方 App iCloud 数据说明</a>。
            如果没有看到可用的删除选项，请邮件联系我们获取协助。
          </li>
          <li>清空应用内诊断后，已复制、导出或发出的副本需另行处理。您可以在 App Store 管理或取消订阅。</li>
        </ul>
        <p>
          您和儿童的监护人可以联系 <a className={linkStyle} href={`mailto:${support}`}>{support}</a>，
          依法请求查阅、复制、更正、补充、删除信息，限制或拒绝处理，撤回同意，或要求解释本政策。符合条件时，您也可请求转移个人信息。
          我们会按需核验身份或监护关系，及时处理我们持有的信息，并协助您处理由设备或 iCloud 账户控制的数据。
        </p>
      </section>

      <section id="children">
        <h2>儿童个人信息保护规则</h2>
        <p>
          本节适用于中国大陆不满十四周岁的儿童、美国不满十三周岁的儿童，以及受其他当地儿童隐私法律保护的用户。
          请父母或其他监护人先阅读本政策，再决定是否允许儿童使用录音复述和远程管理，并由监护人设置家长 PIN、
          开通配对和管理订阅。处理儿童个人信息须按适用法律取得监护人同意。
          监护人可以拒绝开通远程功能或拒绝录音权限，儿童仍可使用无需这些权限的功能。
        </p>
        <p>
          儿童语音只用于设备端当次复述，处理与清理方式见上文。启用远程功能后，只有配对及远程管理所需的
          设备资料、时间设置、汇总时长、休息状态和指令结果等才同步，存放于监护人用于配对的 iCloud 账户的私有数据库。
          监护人可撤回权限、解除配对，或通过上文邮箱查看和申请删除儿童信息、拒绝后续处理。
          请由监护人代为联系支持，避免提交无关的儿童信息。
        </p>
      </section>

      <section>
        <h2>本网页与政策更新</h2>
        <p>
          本政策网页属于 baitengfei.com。网站服务器可能处理请求地址、访问时间和 IP 地址等日志，用于提供和保护网站。
          网站日志按提供服务和排查安全问题所需的期限保留。网站使用 Umami Cloud 统计网页访问，例如页面路径、来源及浏览器信息。服务商及统计数据处理说明见
          <a className={linkStyle} href="https://umami.is/privacy">Umami 隐私政策</a>。
          格噜 App 的录音、屏幕时间和购买数据不会发送给网页统计服务。
        </p>
        <p>
          政策更新会在本页注明。对个人信息处理有重大影响的变更，我们会按适用法律另行告知，并在法律要求时重新取得同意。
        </p>
      </section>

      <div id="english" lang="en" className="mt-12 border-t border-gray-300 pt-6">
        <header>
          <h2>Geroo Privacy Policy</h2>
          <p>Effective <time dateTime="2026-11-29">November 29, 2026</time></p>
        </header>

        <section>
          <h3 className="font-semibold">Scope and contact</h3>
          <p>
            This policy covers the Geroo app for iPhone and iPad, operated by Tengfei Bai. For privacy requests, complaints,
            or questions about children&apos;s data, email <a className={linkStyle} href={`mailto:${support}`}>{support}</a>.
            Geroo does not require a separate account or ask for your Apple Account password.
          </p>
        </section>

        <section>
          <h3 className="font-semibold">Information used by Geroo</h3>
          <p>
            <strong>On-device Screen Time.</strong> With permission, the iPad receives system tokens for the apps, categories,
            and websites you select. It uses those tokens and local settings to apply time limits, track total usage and remaining
            time in the current cycle, and manage breaks. Geroo does not sync the selection tokens or individual app and website
            histories to the parent phone. A salted hash of the parent PIN is stored in the iPad&apos;s device keychain.
          </p>
          <p>
            <strong>Voice playback.</strong> If you start this feature and grant microphone and speech recognition permissions, the
            iPad temporarily records up to 30 seconds. Mandarin speech recognition and playback run on the device.
            Geroo does not upload audio or transcripts or keep a transcript history. The app clears the temporary recording when
            playback ends, is canceled, or encounters a handled error. Other features remain available without these permissions.
          </p>
          <p>
            <strong>Pairing and remote controls.</strong> This optional feature requires both devices to use the same iCloud account.
            The iPhone camera reads the pairing QR code without saving or uploading camera images. Geroo uses your private iCloud
            CloudKit database to store device display names, app-generated device and pairing identifiers, pairing codes and
            credentials, time settings, current-cycle usage totals and break status, remote commands and results, notification
            permission status, and related timestamps. Choose a display name that does not contain a real name if you prefer.
            Apple push notifications signal new commands and can wake the iPad to sync. Turning off notification alerts can
            affect how soon commands reach the iPad in the background. The developer cannot view your private records through
            the CloudKit developer portal.
          </p>
          <p>
            <strong>Membership.</strong> Apple handles payments, renewals, and refunds. Geroo uses verified StoreKit transactions
            and entitlement status to enable, restore, or update membership. The developer does not receive your payment card
            details or send transaction credentials to a separate developer server.
          </p>
          <p>
            <strong>Diagnostics and support.</strong> A limited number of recent diagnostics are stored on the device. These may
            include app version, timestamps, sync or execution status, usage summaries, identifiers, and errors. You can view,
            copy, or clear the in-app iPad diagnostics under Help and Diagnostics. The app does not send these records to the
            developer automatically. If you email support, we receive your address, message, and attachments you choose to share
            and use them to respond. Please leave out PINs, pairing QR codes, Apple Account passwords, and children&apos;s recordings.
          </p>
        </section>

        <section>
          <h3 className="font-semibold">Sharing, security, and retention</h3>
          <p>
            Geroo uses system permissions, the device keychain, pairing credentials, and the private iCloud database to restrict
            access. The app has no advertising, behavioral analytics, or cross-app tracking SDKs. We do not sell personal data
            or use app data for targeted advertising. We use Apple&apos;s CloudKit, push notifications, and App Store services only
            for the functions described above. iCloud storage and processing depend on the account region and the applicable
            operator. GCBD operates iCloud in mainland China. See <a className={linkStyle} href="https://www.apple.com/legal/privacy/">Apple&apos;s privacy policy</a>,
            <a className={linkStyle} href="https://support.apple.com/en-ie/111754"> Apple&apos;s mainland China iCloud information</a> and
            <a className={linkStyle} href="https://www.icloud.com.cn/gcbd-privacy-policy/"> GCBD&apos;s privacy policy</a>.
            We require service providers receiving Geroo personal information to protect it to a standard equivalent to this policy
            under the applicable terms. Where required by law, we provide additional notice and obtain consent for third-party
            or cross-border processing.
          </p>
          <p>
            Local settings remain on the device to apply your time schedule. Pairing codes are valid for ten minutes.
            Expiration of a code or command does not automatically delete its record. During pairing, the private database
            holds current sync state and up to 100 recent commands and their results. Unpairing revokes access and clears the
            associated commands, results, and synced snapshots. It leaves local time settings in place. Some device and pairing
            identifiers, revocation records, and the most recent wake record may remain in iCloud. Support messages and
            attachments are kept through resolution and any necessary follow-up review, unless a longer period is required by law.
          </p>
        </section>

        <section>
          <h3 className="font-semibold">Your choices and rights</h3>
          <p>
            You can revoke permissions in system settings, unpair devices in Geroo, clear in-app diagnostics, or manage your
            subscription in the App Store. Uninstalling Geroo does not delete iCloud data. If Geroo appears in the device&apos;s
            iCloud storage settings, you can use the available controls to manage or delete its iCloud data.
            See <a className={linkStyle} href="https://support.apple.com/en-ie/guide/icloud/mm62d92d6b3e/icloud">Apple&apos;s guide to third-party iCloud app data</a>.
            If the deletion option is unavailable, contact us for assistance. Copies of diagnostics you already exported or
            sent are handled separately.
          </p>
          <p>
            Email <a className={linkStyle} href={`mailto:${support}`}>{support}</a> to request access, a copy, correction, deletion,
            restriction, withdrawal of consent, or an explanation of this policy, as applicable. You may also request data portability
            if you qualify. We verify identity or guardianship
            where needed, respond to requests about data we hold, and help you manage data controlled by your device or iCloud account.
          </p>
        </section>

        <section>
          <h3 className="font-semibold">Children&apos;s privacy</h3>
          <p>
            Parents or legal guardians should review this policy before deciding whether to enable voice playback and remote
            controls for a child. A guardian should set the PIN, pair devices, and manage the subscription.
            For children under 14 in mainland China, children under 13 in the United States, and children protected by other
            applicable local privacy laws, guardian consent must be obtained where required. Guardians may decline voice permissions or remote pairing and still use features that
            do not need those permissions.
          </p>
          <p>
            Voice is processed for the current interaction on the device. When remote controls are enabled, Geroo syncs only
            the pairing and device details, settings, usage totals, break status, and command results needed for those controls
            to the private database of the iCloud account used for pairing. Guardians can revoke permissions, unpair the
            devices, review or request deletion of their child&apos;s data, and refuse further processing using the controls and
            contact details above. Guardians should contact support on behalf of a child and share only necessary information.
          </p>
        </section>

        <section>
          <h3 className="font-semibold">This webpage and policy updates</h3>
          <p>
            This page is hosted on baitengfei.com. Website server logs may include requested URLs, timestamps, and IP addresses
            to deliver and protect the site. Logs are retained as needed to provide the site and investigate security issues.
            The site uses Umami Cloud to measure web visits, including page paths, referrers, and browser information.
            For the provider&apos;s information practices, see <a className={linkStyle} href="https://umami.is/privacy">Umami&apos;s privacy policy</a>.
            App recordings, Screen Time data, and purchase data are not sent to website analytics.
          </p>
          <p>
            We will post updates here and give separate notice and obtain renewed consent for material changes when applicable
            law requires it.
          </p>
        </section>
      </div>
    </article>
  );
}
