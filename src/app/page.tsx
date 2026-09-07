import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { Metadata } from "next";
import DownloadButton from "@/components/DownloadButton";
import { APP, ROUTES, SITE_NAME, SITE_URL, BLOG_POSTS } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Y999 APK Download Pakistan – JazzCash Game App" },
  description:
    "Download Y999 APK for Android in Pakistan. Play slots, Teen Patti, cards & live games. Deposit and withdraw with JazzCash & EasyPaisa.",
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: "Y999 APK Download Pakistan – JazzCash Game App",
    description:
      "Y999 multi-game APK for Pakistan with JazzCash and EasyPaisa cashouts.",
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [{ url: `${SITE_URL}/y999.webp`, width: 512, height: 512, alt: "Y999 Game APK Pakistan" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Y999 APK Download Pakistan – JazzCash Game App",
    description: "Download Y999 APK — slots, cards, Teen Patti, JazzCash payouts.",
    images: [`${SITE_URL}/y999.webp`],
  },
};

const faqs = [
  {
    q: "Is Y999 free to download in Pakistan?",
    a: "Yes. The Y999 APK is free to install on Android. You can explore games with welcome chips before adding real money.",
  },
  {
    q: "Which wallets does Y999 support?",
    a: "Most Pakistani players use JazzCash and EasyPaisa for deposits and withdrawals. Bank transfer may also appear in the wallet menu depending on your build.",
  },
  {
    q: "What is the minimum deposit on Y999?",
    a: "Minimum deposit amounts are shown inside the wallet screen and can change with promotions. Always confirm the live limit before you pay.",
  },
  {
    q: "Can I play Y999 on iPhone?",
    a: "The native APK targets Android. Some builds also open in a mobile browser; for the full install experience, Android is recommended.",
  },
  {
    q: "How do Y999 withdrawals work?",
    a: "Open Wallet, choose Withdraw, pick JazzCash or EasyPaisa, enter your registered number and amount, then submit. Processing time depends on verification and network load.",
  },
  {
    q: "Is Y999 safe to use?",
    a: "Download only from this site or the link we publish here, enable unknown-source installs carefully, and never share OTPs. Real-money play always carries risk — set limits.",
  },
  {
    q: "Does Y999 have a referral program?",
    a: "Yes. Share your invite code; when friends register and play, referral rewards can credit to your wallet. Details vary by campaign — see our referral guide.",
  },
  {
    q: "What games are inside Y999?",
    a: "Expect slots, Teen Patti and other card tables, fishing-style titles, sports-style markets, and live-style rooms depending on the current lobby catalogue.",
  },
];

export default function Home() {
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        description: "Y999 game APK download and guides for Pakistani players",
        inLanguage: "en-US",
        areaServed: { "@type": "Country", name: "Pakistan", alternateName: "PK" },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/y999.webp`,
          width: 512,
          height: 512,
        },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: "Y999 APK Download Pakistan – JazzCash Game App",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        primaryImageOfPage: { "@id": `${SITE_URL}/#app-icon` },
      },
      {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#app-icon`,
        url: `${SITE_URL}/y999.webp`,
        contentUrl: `${SITE_URL}/y999.webp`,
        width: 512,
        height: 512,
        caption: "Y999 official app icon for Android in Pakistan",
      },
      {
        "@type": "SoftwareApplication",
        name: "Y999",
        operatingSystem: APP.os,
        applicationCategory: "GameApplication",
        image: { "@id": `${SITE_URL}/#app-icon` },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: APP.ratingValue,
          bestRating: "5",
          ratingCount: APP.ratingCount,
        },
        offers: {
          "@type": "Offer",
          price: APP.price,
          priceCurrency: APP.currency,
        },
        downloadUrl: `${SITE_URL}${ROUTES.download}`,
        softwareVersion: APP.version,
        fileSize: APP.size,
        description:
          "Multi-game Android app with slots, Teen Patti, cards, and JazzCash / EasyPaisa cashouts for Pakistan.",
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "HowTo",
        name: "How to download and install Y999 APK on Android",
        description: "Install the Y999 APK on an Android phone in Pakistan.",
        totalTime: "PT5M",
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Open the download page",
            text: "Visit y9999games.com.pk and tap Download Now on the official Y999 page.",
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Save the APK",
            text: "Allow the browser to download the APK file into your Downloads folder.",
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Allow unknown apps",
            text: "In Android Settings, permit installs from your browser or file manager.",
          },
          {
            "@type": "HowToStep",
            position: 4,
            name: "Install and open",
            text: "Open the APK, confirm install, then launch Y999 to register or log in.",
          },
        ],
      },
    ],
  };

  return (
    <>
      <Script
        id="homepage-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <section className="py-8 md:py-16 px-4 md:px-8 max-w-7xl mx-auto" style={{ minHeight: "400px" }}>
        <div className="md:flex md:items-start md:justify-between md:space-x-12 lg:space-x-20">
          <div className="md:w-1/2 space-y-6">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
                Play Y999 Game Online with Fast PKR Withdrawals
              </h1>
              <p className="text-xl md:text-2xl font-semibold text-accent">
                Android multi-game APK built for JazzCash & EasyPaisa players
              </p>
            </div>

            <p className="text-lg text-gray-300 leading-relaxed">
              Y999 gathers slots, Teen Patti, card tables, and live-style rooms in one lightweight APK.
              Pakistani players can top up and cash out through familiar wallets without learning a foreign payment flow.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center sm:justify-start">
              <DownloadButton />
              <div className="flex items-center gap-2 text-sm text-gray-300" aria-label={`Rated ${APP.ratingValue} out of 5 from ${APP.ratingCount} ratings`}>
                <span className="text-accent font-bold text-lg">{APP.ratingValue}</span>
                <span className="text-[#F59E0B]" aria-hidden="true">★★★★☆</span>
                <span className="text-gray-400">({Number(APP.ratingCount).toLocaleString()})</span>
                <span className="text-gray-500">· Free · Android · Game</span>
              </div>
            </div>

            <div className="flex flex-row gap-4 justify-center sm:justify-start mt-6" style={{ minHeight: "120px" }}>
              <div className="bg-[#0A1A10] p-5 rounded-2xl text-center flex-1 max-w-[160px]">
                <div className="text-white text-2xl font-bold mb-1">{APP.downloads}</div>
                <div className="text-gray-400 text-sm">Downloads</div>
              </div>
              <div className="bg-[#0A1A10] p-5 rounded-2xl text-center flex-1 max-w-[160px]">
                <div className="text-white text-2xl font-bold mb-1">{APP.ratingValue}</div>
                <div className="text-gray-400 text-sm">Avg Rating</div>
              </div>
              <div className="bg-[#0A1A10] p-5 rounded-2xl text-center flex-1 max-w-[160px]">
                <div className="text-white text-2xl font-bold mb-1">{APP.size}</div>
                <div className="text-gray-400 text-sm">App Size</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm italic">*Primary APK targets Android {APP.os.replace("Android ", "")}</p>
          </div>

          <div className="hidden md:block md:w-1/2 md:mt-8">
            <figure className="ml-auto text-center" style={{ width: "320px", maxWidth: "100%" }}>
              <div style={{ width: "320px", height: "320px" }}>
                <Image
                  src="/y999.webp"
                  alt="Y999 official game APK icon for Pakistan Android download"
                  title="Y999"
                  width={320}
                  height={320}
                  className="object-contain drop-shadow-2xl"
                  priority
                  fetchPriority="high"
                  quality={90}
                  sizes="320px"
                  style={{ width: "100%", height: "100%", objectFit: "contain" }}
                />
              </div>
              <figcaption className="text-gray-400 text-xs mt-2">Y999 — multi-game APK for Pakistan</figcaption>
            </figure>
          </div>
          <div className="mt-8 md:hidden">
            <figure className="mx-auto text-center" style={{ width: "280px", maxWidth: "100%" }}>
              <div style={{ width: "280px", height: "280px" }}>
                <Image
                  src="/y999.webp"
                  alt="Y999 official game APK icon for Pakistan Android download"
                  title="Y999"
                  width={280}
                  height={280}
                  className="object-contain drop-shadow-2xl"
                  priority
                  fetchPriority="high"
                  quality={90}
                  sizes="280px"
                  style={{ width: "100%", height: "100%", objectFit: "contain" }}
                />
              </div>
              <figcaption className="text-gray-400 text-xs mt-2">Y999 — multi-game APK for Pakistan</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto" id="download">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-accent">Y999 APK details</h2>
        <div className="overflow-hidden rounded-2xl shadow-2xl border border-gray-800">
          <table className="min-w-full divide-y divide-gray-800">
            <tbody className="divide-y divide-gray-800">
              {[
                ["App Name", "Y999"],
                ["Developer", "Y999 Game"],
                ["Category", "Cards, Casino-style Games"],
                ["Size", APP.size],
                ["Latest Version", APP.version],
                ["Required OS", APP.os],
                ["Last Update", APP.updated],
                ["Downloads", APP.downloads],
                ["Rating", `${APP.ratingValue} / 5 (${Number(APP.ratingCount).toLocaleString()} ratings)`],
                ["Language", APP.languages],
                ["Price", "Free"],
              ].map(([label, value], i) => (
                <tr key={label} className={i % 2 === 0 ? "bg-[#0A1A10]/60" : "bg-[#06100A]/60"}>
                  <td className="py-4 px-6 font-medium text-white">{label}</td>
                  <td className="py-4 px-6 text-gray-200">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-gray-400 text-sm">
          Need the install walkthrough? Open the full{" "}
          <Link href={ROUTES.download} className="text-accent hover:underline">
            Y999 download guide
          </Link>
          .
        </p>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-3xl font-bold mb-6 text-accent">What is the Y999 game?</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            Y999 is an Android gaming lobby that mixes skill-leaning card tables with faster entertainment titles.
            Instead of juggling several apps, you open one client, pick a room, and manage your balance from a single wallet.
          </p>
          <p className="text-gray-300 leading-relaxed">
            For players in Pakistan, the practical advantage is local payment familiarity. JazzCash and EasyPaisa keep
            deposits and withdrawals in PKR workflows you already use for bills and transfers. That lowers friction for
            beginners who want a clear path from install to first session.
          </p>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-3xl font-bold mb-6 text-accent">Why Pakistani players choose Y999</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            Search interest around Y999 usually clusters on APK download, JazzCash cashouts, referral codes, and safety.
            The app answers those intents with a compact install size, a mixed game catalogue, and wallet screens that
            speak the language of local mobile money.
          </p>
          <p className="text-gray-300 leading-relaxed">
            Daily login extras and invite rewards give new accounts something to do before a large deposit. Combined with
            short load times on mid-range phones, that keeps Y999 practical for evening sessions on mobile data.
          </p>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-[#06100A] rounded-xl p-8 border border-gray-800">
          <h2 className="text-3xl font-bold mb-10 text-accent text-center">Y999 app screenshots</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { src: "/y999-game.webp", alt: "Y999 game lobby showing available tables and slots", caption: "Game lobby" },
              { src: "/y999-pakistan.webp", alt: "Y999 Pakistan-focused mobile interface", caption: "Pakistan UI" },
              { src: "/y999-deposit-money.webp", alt: "Y999 deposit money screen with wallet options", caption: "Deposit wallet" },
              { src: "/y999-account.webp", alt: "Y999 account profile and login area", caption: "Account screen" },
              { src: "/y999-referral-program.webp", alt: "Y999 referral program invite rewards screen", caption: "Referral rewards" },
              { src: "/y999.webp", alt: "Y999 brand icon used on Android home screen", caption: "App icon" },
            ].map((img) => (
              <figure key={img.src} className="rounded-lg overflow-hidden">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={400}
                  height={711}
                  className="w-full h-auto"
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <figcaption className="text-center text-gray-300 mt-3 font-medium">{img.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-accent">Key features of Y999</h2>
          <div className="space-y-6">
            {[
              {
                title: "Wide game library",
                body: "Slots, Teen Patti, fishing-style rooms, and live-style tables sit in one lobby. You switch categories without closing the app, which helps when you want a short spin after a longer card session.",
              },
              {
                title: "Local wallet flow",
                body: "Deposits and withdrawals lean on JazzCash and EasyPaisa. That matters for players who do not want international cards or slow bank-only rails for every top-up.",
              },
              {
                title: "Daily tasks and events",
                body: "Login streaks, missions, and limited-time events add structure to the week. Completing small tasks can top up your balance between bigger sessions.",
              },
              {
                title: "Referral earning",
                body: "Invite friends with your code. When they register and play, referral rewards may credit automatically — useful if you already share apps in WhatsApp groups.",
              },
              {
                title: "Lightweight Android build",
                body: `Around ${APP.size}, Y999 installs quickly on common Pakistani Android devices running ${APP.os} and newer.`,
              },
              {
                title: "In-app support path",
                body: "When a deposit hangs or a login OTP fails, support channels inside the app (and our contact page) give you a place to escalate with screenshots and order IDs.",
              },
            ].map((f, i) => (
              <div key={f.title} className="bg-[#0A1A10] rounded-xl p-6 border-l-4 border-accent">
                <h3 className="text-xl font-bold mb-3 text-accent">
                  {i + 1}. {f.title}
                </h3>
                <p className="text-gray-300">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">Bonuses and rewards overview</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            New accounts often see a welcome package, then daily login chips, deposit match offers, and referral credits.
            Exact percentages change with campaigns, so treat in-app banners as the source of truth for the day you claim.
          </p>
          <p className="text-gray-300 leading-relaxed">
            For a deeper breakdown of invite codes and how not to waste bonus turnover, read{" "}
            <Link href={`${ROUTES.blog}/${BLOG_POSTS[2].slug}`} className="text-accent hover:underline">
              Y999 referral code and bonuses
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">Download and install Y999</h2>
          <ol className="list-decimal pl-5 space-y-3 text-gray-300">
            <li>Open y9999games.com.pk on your Android browser and tap Download Now.</li>
            <li>Save the APK, then allow installs from that browser or file manager in Settings.</li>
            <li>Open the file, confirm installation, and launch Y999.</li>
            <li>Register with your mobile number, verify OTP, and set a strong password.</li>
          </ol>
          <p className="text-gray-300 mt-6">
            Full screenshots and troubleshooting live on the{" "}
            <Link href={ROUTES.download} className="text-accent hover:underline">
              download Y999 page
            </Link>
            . Prefer desktop? See{" "}
            <Link href={ROUTES.pc} className="text-accent hover:underline">
              Y999 for PC
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">Registration and login</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            Create an account with a Pakistani mobile number you control. Keep the same number for wallet payouts so
            JazzCash or EasyPaisa name checks stay simple. After OTP verification, store your password offline — do not
            reuse it from social apps.
          </p>
          <p className="text-gray-300 leading-relaxed">
            Stuck on OTP or password reset? Follow{" "}
            <Link href={`${ROUTES.blog}/${BLOG_POSTS[1].slug}`} className="text-accent hover:underline">
              create Y999 account and login
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">Deposit and withdraw money</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            Open Wallet → Deposit, choose JazzCash or EasyPaisa, enter the amount, and complete payment in your wallet app.
            For cashouts, pick Withdraw, confirm the registered number, and submit only after your account meets any
            verification rules shown on screen.
          </p>
          <p className="text-gray-300 leading-relaxed">
            Step-by-step guides:{" "}
            <Link href={ROUTES.deposit} className="text-accent hover:underline">
              deposit money in Y999
            </Link>{" "}
            and{" "}
            <Link href={ROUTES.withdraw} className="text-accent hover:underline">
              withdraw money from Y999
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">Payment methods in Pakistan</h2>
          <ul className="space-y-3 text-gray-300">
            <li>
              <strong className="text-white">JazzCash</strong> — widely used for quick mobile top-ups and withdrawals to the same wallet number.
            </li>
            <li>
              <strong className="text-white">EasyPaisa</strong> — alternate mobile wallet path with similar in-app steps.
            </li>
            <li>
              <strong className="text-white">Bank options</strong> — some builds list bank transfer; check the live wallet menu for availability and fees.
            </li>
          </ul>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">Troubleshooting basics</h2>
          <ul className="space-y-3 text-gray-300 list-disc pl-5">
            <li>Install blocked → enable Unknown apps for your browser, then retry the APK.</li>
            <li>OTP delay → wait 60 seconds, check SMS permission, or resend once on stable network.</li>
            <li>Deposit pending → confirm the wallet SMS succeeded, then refresh Wallet; keep the order ID for support.</li>
            <li>App lag → clear cache, close background apps, or reinstall the latest APK from this site.</li>
          </ul>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">Quick tips before you play</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            Start on lower tables, claim daily rewards before depositing large amounts, and stop after a planned loss limit.
            Chasing losses is the fastest way to empty a JazzCash balance. More detail:{" "}
            <Link href={`${ROUTES.blog}/${BLOG_POSTS[3].slug}`} className="text-accent hover:underline">
              Y999 tips and common mistakes
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">Pros and cons</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-accent mb-3">Pros</h3>
              <ul className="space-y-2 text-gray-300 list-disc pl-5">
                <li>Mixed lobby (slots + cards) in one APK</li>
                <li>JazzCash / EasyPaisa oriented wallet UX</li>
                <li>Small install size for mid-range phones</li>
                <li>Referral and daily reward loops</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold text-accent mb-3">Cons</h3>
              <ul className="space-y-2 text-gray-300 list-disc pl-5">
                <li>Real-money risk — losses are possible</li>
                <li>Android-first; iOS is not a native APK focus</li>
                <li>Bonus rules can change without long notice</li>
                <li>Fake mirror APKs exist — verify the source</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">Safety and responsible play</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            Only install Y999 from links published on {SITE_URL.replace("https://", "")}. Never share OTPs or wallet PINs.
            Treat entertainment budgets separately from rent and bills. If a site promises “guaranteed income,” walk away.
          </p>
          <p className="text-gray-300 leading-relaxed">
            Read our full safety article:{" "}
            <Link href={`${ROUTES.blog}/${BLOG_POSTS[0].slug}`} className="text-accent hover:underline">
              Is Y999 safe, real or fake in Pakistan?
            </Link>
          </p>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">Customer support</h2>
          <p className="text-gray-300 leading-relaxed">
            Use in-app help for transaction IDs and login issues. For site questions, visit{" "}
            <Link href={ROUTES.contact} className="text-accent hover:underline">
              Contact Us
            </Link>{" "}
            or email support from the contact page. Include screenshots and the time of the problem.
          </p>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-accent">Frequently asked questions</h2>
          <div className="space-y-6">
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 className="text-lg font-semibold text-white mb-2">{f.q}</h3>
                <p className="text-gray-300">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-accent">Ready to try Y999?</h2>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Download the latest APK, register with your own number, and explore tables at a stake you can afford.
            Local wallets keep the money path clear — responsible limits keep the session healthy.
          </p>
          <DownloadButton />
        </div>
      </section>
    </>
  );
}
