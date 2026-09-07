import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { Metadata } from "next";
import DownloadButton from "@/components/DownloadButton";
import { APP, ROUTES, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Y999 Game Pakistan | Free Download Official APK" },
  description:
    "Download Y999 APK for Android in Pakistan. Play slots, Teen Patti, cards & live games. Deposit and withdraw with JazzCash & EasyPaisa.",
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: "Y999 Game Pakistan | Free Download Official APK",
    description:
      "Y999 multi-game APK for Pakistan with JazzCash and EasyPaisa cashouts.",
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [{ url: `${SITE_URL}/y999.webp`, width: 512, height: 512, alt: "Y999 Game APK Pakistan" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Y999 Game Pakistan | Free Download Official APK",
    description: "Download Y999 APK — slots, cards, Teen Patti, JazzCash payouts.",
    images: [`${SITE_URL}/y999.webp`],
  },
};

const faqs = [
  {
    q: "Can I download Y999 game app PK on PC?",
    a: "Yes, it can be downloaded on PC. However, if you want to install it then you first need an APK emulator.",
  },
  {
    q: "Can I get real money rewards on this app?",
    a: "Yes, there are real money rewards available including welcome bonus, referral program and VIP bonuses.",
  },
  {
    q: "What if I forget my password on Y999 game app?",
    a: "If you do not remember your password then you can easily reset it via your SMS verification.",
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
        name: "Y999 Game Pakistan | Free Download Official APK",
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
        name: "How to download and install Y999 Game APK on Android",
        description: "Install the Y999 Game APK on an Android phone in Pakistan.",
        totalTime: "PT5M",
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Check system requirements",
            text: "Check minimum system requirements, free storage space, and a stable internet connection.",
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Download Y999 Game",
            text: "Click the download link and download the Y999 Game APK.",
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Enable unknown sources",
            text: "Enable unknown sources in Android settings for your browser or file manager.",
          },
          {
            "@type": "HowToStep",
            position: 4,
            name: "Install from Downloads",
            text: "Open the APK from the Downloads folder and complete installation.",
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

      {/* Hero */}
      <section className="py-8 md:py-16 px-4 md:px-8 max-w-7xl mx-auto" style={{ minHeight: "400px" }}>
        <div className="md:flex md:items-start md:justify-between md:space-x-12 lg:space-x-20">
          <div className="md:w-1/2 space-y-6">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">Y999 Game</h1>
              <p className="text-2xl md:text-3xl lg:text-4xl font-semibold text-accent">
                Pakistan&apos;s Most Trusted Gaming Platform 2026
              </p>
            </div>

            <p className="text-lg text-gray-300 leading-relaxed">
              Y999 Game is a Pakistani-style casino app with cards, slots, live games and local JazzCash &amp; EasyPaisa
              payments — plus welcome bonuses, VIP rewards and a refer &amp; earn program.
            </p>

            <div className="flex flex-col items-center sm:items-start gap-4">
              <DownloadButton />
              <div
                className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-sm text-gray-300"
                aria-label={`Rated ${APP.ratingValue} out of 5 from ${APP.ratingCount} ratings`}
              >
                <span className="text-accent font-bold text-lg">{APP.ratingValue}</span>
                <span className="text-[#F59E0B]" aria-hidden="true">
                  ★★★★☆
                </span>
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
            <p className="text-gray-400 text-sm italic">*Available for Android devices. PC via emulator.</p>
          </div>

          <div className="hidden md:block md:w-1/2 md:mt-8">
            <figure className="ml-auto text-center" style={{ width: "320px", maxWidth: "100%" }}>
              <div style={{ width: "320px", height: "320px" }}>
                <Image
                  src="/y999.webp"
                  alt="Y999 Game official APK icon for Pakistan"
                  title="Y999 Game"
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
              <figcaption className="text-gray-400 text-xs mt-2">Y999 Game — official APK for Pakistan</figcaption>
            </figure>
          </div>
          <div className="mt-8 md:hidden">
            <figure className="mx-auto text-center" style={{ width: "280px", maxWidth: "100%" }}>
              <div style={{ width: "280px", height: "280px" }}>
                <Image
                  src="/y999.webp"
                  alt="Y999 Game official APK icon for Pakistan"
                  title="Y999 Game"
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
              <figcaption className="text-gray-400 text-xs mt-2">Y999 Game — official APK for Pakistan</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* APK details */}
      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto" id="download">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-accent">Download Info Table</h2>
        <div className="overflow-hidden rounded-2xl shadow-2xl border border-gray-800">
          <table className="min-w-full divide-y divide-gray-800">
            <tbody className="divide-y divide-gray-800">
              {[
                ["App Name", "Y999 Game"],
                ["Developer", "Y999 Game"],
                ["Category", "Cards, Slots, Casino-style Games"],
                ["Size", APP.size],
                ["Latest Version", APP.version],
                ["Required OS", APP.os],
                ["Last Update", APP.updated],
                ["Downloads", APP.downloads],
                ["Rating", `${APP.ratingValue} / 5 (${Number(APP.ratingCount).toLocaleString()} ratings)`],
                ["Language", "English, Urdu"],
                ["Payments", "JazzCash, EasyPaisa, Bank"],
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
      </section>

      {/* Screenshots */}
      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-[#06100A] rounded-xl p-8 border border-gray-800">
          <h2 className="text-3xl font-bold mb-10 text-accent text-center">Y999 Game App Screenshots</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { src: "/y999-game.webp", alt: "Y999 game lobby showing available tables and slots", caption: "Game lobby" },
              { src: "/y999-pakistan.webp", alt: "Y999 Pakistan-focused mobile interface", caption: "Pakistan UI" },
              { src: "/y999-deposit-money.webp", alt: "Y999 deposit money screen with wallet options", caption: "Deposit wallet" },
              { src: "/y999-account.webp", alt: "Y999 account profile and login area", caption: "Account screen" },
              { src: "/y999-referral-program.webp", alt: "Y999 referral program invite rewards screen", caption: "Referral rewards" },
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
          <h2 className="text-3xl font-bold mb-6 text-accent">Overview</h2>
          <p className="text-gray-300 leading-relaxed">
            There are numerous casino platforms available in the market but if you are looking for a reliable and a fresh
            experience then Y999 game is your answer. Download this amazing game app and start playing your favorite games
            such as cards and slot machines. It is designed for the Pakistani players and therefore allows you to use the
            app easily through its bilingual interface. It also has many rewards and bonuses including referral program,
            VIP club and cash back offers.
          </p>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-3xl font-bold mb-6 text-accent">About Y999 Game</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            Mobile gaming apps are great to pass time whenever you are bored. Casino style apps are one of those gaming
            apps that are popular these days. Not only you can enjoy games but also get some real money rewards. However
            there are thousands of such apps available and it might be difficult for you to choose the best app to
            download. So if you are looking for a legit and reliable gaming app then you should download Y999 game app. It
            is a Pakistani style casino app with lots of different types of features.
          </p>
          <p className="text-gray-300 leading-relaxed">
            Y999 game app is great for those who want to pass their time during their free time and also to make some cash.
            You can start playing different types of games including traditional and modern poker, live games, slot
            machines and sports. Most importantly you can enjoy these games without any worry because your information is
            kept secure on the app. There is end to end encryption and many other security protocols. You can also enable
            two factor authentication for safety.
          </p>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">Best Rewards, Bonuses and Promotions</h2>
          <p className="text-gray-300 leading-relaxed mb-6">
            One of the best features of casino style apps is that it offers bonuses and rewards. So unlike other gaming
            apps, this app also has many important rewards and bonuses that are given below.
          </p>

          <div className="space-y-6">
            <div className="bg-[#0A1A10] rounded-xl p-6 border-l-4 border-accent">
              <h3 className="text-xl font-bold mb-3 text-accent">Welcome Bonus</h3>
              <p className="text-gray-300 leading-relaxed">
                Y999 game app offers you a welcome bonus of free coins. It is available once you register on the app.
                However if you are creating a duplicate account then you cannot claim this bonus. Make sure this is your
                first time registering on the app using your phone number.
              </p>
            </div>
            <div className="bg-[#0A1A10] rounded-xl p-6 border-l-4 border-accent">
              <h3 className="text-xl font-bold mb-3 text-accent">First Deposit Bonus</h3>
              <p className="text-gray-300 leading-relaxed">
                Luckily common new players also get their first deposit bonus. So whenever you are making your purchase on
                the app, you will get some free coins. This offer is available on all types of transactions including bank
                transfers, JazzCash and EasyPaisa.
              </p>
            </div>
            <div className="bg-[#0A1A10] rounded-xl p-6 border-l-4 border-accent">
              <h3 className="text-xl font-bold mb-3 text-accent">Cash Back Offers</h3>
              <p className="text-gray-300 leading-relaxed">
                Most importantly there are cash back offers on slots and card games. So whenever you are trying to play
                these games and not winning, you will get some of the percentage back.
              </p>
            </div>
            <div className="bg-[#0A1A10] rounded-xl p-6 border-l-4 border-accent">
              <h3 className="text-xl font-bold mb-3 text-accent">VIP Rewards</h3>
              <p className="text-gray-300 leading-relaxed">
                If you have been using this app for a long time, make sure to join a VIP club. This is important because it
                is for the loyal players and offer many important features. You will get rewards like upgrade bonus, sign
                in buffs and monthly bonuses.
              </p>
            </div>
            <div className="bg-[#0A1A10] rounded-xl p-6 border-l-4 border-accent">
              <h3 className="text-xl font-bold mb-3 text-accent">Seasonal Offers</h3>
              <p className="text-gray-300 leading-relaxed">
                There are also many seasonal offers depending on the time of the year. These days you can avail
                independence offer and reward on the app.
              </p>
            </div>
            <div className="bg-[#0A1A10] rounded-xl p-6 border-l-4 border-accent">
              <h3 className="text-xl font-bold mb-3 text-accent">Download Y999 Game Bonus</h3>
              <p className="text-gray-300 leading-relaxed">
                For those players who download the app, you will get a download bonus. As soon as you download it there are
                free coins available to you.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">Y999 Game Refer and Earn Program</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            Y999 game app also has a referral program. Like other casino style apps, it also has a great option to avail.
            So for example if you invite your friends on the app, you will get up to PKR 600 for free. For this you have to
            register on the app, go to your profile and copy the link to share. You can also use QR code to invite users.
          </p>
          <figure className="max-w-sm mt-6">
            <Image
              src="/y999-referral-program.webp"
              alt="Y999 Game refer and earn program screen"
              width={360}
              height={640}
              className="rounded-lg w-full h-auto"
              loading="lazy"
            />
          </figure>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">Important Features</h2>
          <p className="text-gray-300 leading-relaxed mb-6">
            This app has some of the best and unique features to enjoy. Here are some of the features that other apps might
            not offer.
          </p>
          <div className="space-y-6">
            {[
              {
                title: "Simple App",
                body: "First of all, Y999 game app is really a simple app. It is created in a way that it is suitable for the new players as well as advanced players. It also contains many simple games so that you can start your gaming journey. Furthermore transactions and registration process is also simple.",
              },
              {
                title: "Variety in Games",
                body: "There is a great variety in the games available. So if you open slot machines, card games or any other category you will find many different themes. These things will keep you engaged for a long time. Moreover with the latest updates new variants will be available.",
              },
              {
                title: "Real Money Rewards",
                body: "Through the games and rewards, you can make real money bonuses. This is a rigid way to make money on Y999 Game. You can also check some tournaments to get Jackpot and withdraw your money.",
              },
              {
                title: "Socialise",
                body: "Through the live games as well as tournaments you can also engage and socialize with other players. Socialization is great because you can learn some tips and tricks from the advanced players. You can also communicate through Telegram or Facebook.",
              },
              {
                title: "Profile Management",
                body: "Now you can also manage and customize your profile according to your preference. For example if you go to the settings you can change your name and players ID. Furthermore there is an option to switch between English and Urdu language. Finally you can link your social media accounts on Y999 Game.",
              },
              {
                title: "Demo Mode",
                body: "For the new players who do not know the game rules, they can simply go to the demo mode and practice the games. This way they can learn the gameplay and the rules. Once you have become a pro player you can then invest some money and start playing the real games.",
              },
              {
                title: "Local Wallet Transactions",
                body: "If you want to deposit or withdraw your money, the process is really simple. On the app you can link Pakistani wallet accounts such as EasyPaisa and JazzCash. This will allow you to withdraw your cash instantly in a safe manner.",
              },
              {
                title: "Smooth Performance",
                body: "The performance of Y999 Game is also really smooth. You can download the app within few seconds and after that register on it in a easy way. There are no bugs and crashes on the app. You can also play the games without any buffering time.",
              },
              {
                title: "Latest Updates",
                body: "Keep checking the latest update of the APK so that you can regularly update it. With each update you can get new features to enjoy. First of all these will include new games, new variants and many other new rewards.",
              },
              {
                title: "Generous Rewards",
                body: "There are many rewards and bonuses and all of them are highly generous. If you do not know how to play games then you can claim rewards and bonuses and start making money on Y999 Game.",
              },
            ].map((f, i) => (
              <div key={f.title} className="bg-[#0A1A10] rounded-xl p-6 border-l-4 border-accent">
                <h3 className="text-xl font-bold mb-3 text-accent">
                  {i + 1}. {f.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            How to Download and Install Y999 Game APK on Android?
          </h2>
          <ul className="list-disc pl-5 space-y-3 text-gray-300 mb-6">
            <li>
              First of all check all the minimum system requirements of the app. Check if you have enough space on the
              phone and stable Internet connection.
            </li>
            <li>After that click on the link and download Y999 Game.</li>
            <li>Once it is downloaded enable unknown sources in the settings.</li>
            <li>Finally install it from the downloads folder.</li>
          </ul>
          <div className="flex justify-center">
            <DownloadButton />
          </div>
          <p className="text-gray-400 text-sm mt-4">
            Need more detail? See the{" "}
            <Link href={ROUTES.download} className="text-accent hover:underline">
              download guide page
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">Download and Install Steps for PC</h2>
          <ul className="list-disc pl-5 space-y-3 text-gray-300">
            <li>You can also enjoy games on a bigger screen if you download it on your PC. Click on the link and download the app.</li>
            <li>Once it is downloaded, get an APK emulator like BlueStacks from Google Play Store.</li>
            <li>Use the emulator to install Y999 Game on your PC.</li>
          </ul>
          <p className="text-gray-400 text-sm mt-4">
            Full walkthrough:{" "}
            <Link href={ROUTES.pc} className="text-accent hover:underline">
              Y999 for PC
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">How to Use The App on iOS Device?</h2>
          <p className="text-gray-300 leading-relaxed">
            This app cannot be directly downloaded on iOS device because APK files are not compatible with iPhone devices.
            However you can click on the link and then open it on your browser. There you can register on it and start
            playing the games.
          </p>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Step by Step Guide on How to Register and Create an Account
          </h2>
          <ul className="list-disc pl-5 space-y-3 text-gray-300">
            <li>If you want to play the games and claim your rewards, it is important that you register on Y999 Game.</li>
            <li>Once the download is complete click on the register button.</li>
            <li>Enter your phone number and other important details.</li>
            <li>Create a password and retype.</li>
            <li>Verify through OTP received on your SMS.</li>
            <li>Read all the terms and conditions and then click on register button.</li>
          </ul>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">Login Guide</h2>
          <p className="text-gray-300 leading-relaxed">
            Once you have created an account, logging in on the app is really simple. All you have to do is open the app
            and enter your details like phone number and your password to continue. You can also reset your password if you
            do not remember your login details. For this you need SMS verification.
          </p>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">How to Start Playing Games on Y999 Game?</h2>
          <p className="text-gray-300 leading-relaxed">
            Once you have completed download and registration process, playing games on the app is really easy. All you
            have to do is check different categories of the games. If you want to play luck based games then you can try
            slot machines otherwise there are many strategic games like cards. Check your account if you have some coins
            that you can wager in the games. Otherwise you can purchase them or get your coins from different bonuses.
          </p>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">Popular Gaming Categories</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-accent mb-2">Color Prediction</h3>
              <p className="text-gray-300 leading-relaxed">
                Start your gaming journey with the color prediction games which are really simple to play. It is the best
                form of games for the new players and for those who want to try something new.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-accent mb-2">Fishing</h3>
              <p className="text-gray-300 leading-relaxed">
                Fish shooting games are also bit advanced from color prediction but they are highly engaging. They can be
                played by moderate to advanced players. You can select your weapon and then start targeting fishes to make
                money.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-accent mb-2">Slots and Spins</h3>
              <p className="text-gray-300 leading-relaxed">
                Check some slot machines and spins on the app. There are many high RTP options available. Once you spin the
                reel you can then get a chance to win a jackpot.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-accent mb-2">Cards</h3>
              <p className="text-gray-300 leading-relaxed">
                There are also many card games available. You will find many different variables including traditional and
                modern card games. These are strategic but sometimes luck plays a role.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-accent mb-2">Live</h3>
              <p className="text-gray-300 leading-relaxed">
                For the live games you can check examples like baccarat, poker, blackjack and many other games. These games
                can be played in real time against the real players.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            How to Deposit and Withdraw Money on Y999 Game App?
          </h2>

          <h3 className="text-xl font-bold text-accent mb-4">Deposit</h3>
          <ul className="list-disc pl-5 space-y-2 text-gray-300 mb-6">
            <li>If you want to play the games and you need some coins then you can purchase.</li>
            <li>First of all login on Y999 Game and then go to your profile.</li>
            <li>There you can see a deposit button click on it.</li>
            <li>Now choose the bundle of your choice or just enter any amount starting from PKR 100 up to PKR 50,000.</li>
            <li>Choose EasyPaisa or JazzCash as your payment option.</li>
            <li>On the next page enter account holder name and account number.</li>
            <li>Once you submit it click on deposit button.</li>
            <li>After that verify the transaction through OTP.</li>
            <li>Check if you have received the coins on your app.</li>
          </ul>
          <p className="text-gray-400 text-sm mb-8">
            More detail:{" "}
            <Link href={ROUTES.deposit} className="text-accent hover:underline">
              deposit money in Y999
            </Link>
            .
          </p>

          <h3 className="text-xl font-bold text-accent mb-4">Withdraw</h3>
          <ul className="list-disc pl-5 space-y-2 text-gray-300">
            <li>If you have above PKR 100 you can easily withdraw by clicking on withdraw button.</li>
            <li>Now you can enter the amount in the box.</li>
            <li>Choose how you want to receive the amount such as EasyPaisa or JazzCash.</li>
            <li>If you have not entered your account number then click on + and enter all the details including your name.</li>
            <li>Enter the transaction password and double check all the details.</li>
            <li>Finally press the withdraw button.</li>
            <li>You can also check if your transaction has been processed, pending or rejected.</li>
            <li>In case it is rejected you can contact the customer support team and ask for help.</li>
          </ul>
          <p className="text-gray-400 text-sm mt-4">
            More detail:{" "}
            <Link href={ROUTES.withdraw} className="text-accent hover:underline">
              withdraw money from Y999
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">Why Choose Y999 Game?</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-accent mb-2">Safe and Secure</h3>
              <p className="text-gray-300 leading-relaxed">
                Unlike other casino platforms, Y999 game app is built with strong security in mind. Your information and
                data can be protected with encryption. You can also go to the settings and turn on two factor
                authentication.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-accent mb-2">Different Games</h3>
              <p className="text-gray-300 leading-relaxed">
                On the app there is a great variety of games. Every game has a different variant and theme available. These
                themes are not available on other apps so you can enjoy an immersive experience here.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-accent mb-2">Local Design</h3>
              <p className="text-gray-300 leading-relaxed">
                Finally, due to the local design, this app is trending. It has bilingual interface, local wallet design and
                an app that can be easily used by the Pakistani users.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">Tips to Play</h2>
          <ul className="list-disc pl-5 space-y-3 text-gray-300">
            <li>
              You first need to check terms and conditions of the app. It also states that you have to be above 18 years
              old to register on the app.
            </li>
            <li>
              You also have to check rules and the gameplay of the games before playing. You can also practice these games
              in the guest mode.
            </li>
            <li>
              Always start with a small amount. When you are making a deposit as a first time user then you should start
              with PKR 100 to avoid the risk.
            </li>
            <li>While playing the games you should play them fairly and be respectful to other players.</li>
            <li>There are many high RTP games that you can try if you want lots of money.</li>
            <li>Finally take this app as a source of entertainment and never rely on it for your main earning.</li>
          </ul>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">Review</h2>
          <p className="text-gray-300 leading-relaxed">
            I have personally used different casino apps for the past few years. There were many great experiences however
            Y999 game app is one of the best that I have used. It has all my favorite games, the rewards and bonuses are
            also generous and the app itself is very easy to use. I would definitely recommend you to check it.
          </p>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">Conclusion</h2>
          <p className="text-gray-300 leading-relaxed mb-6">
            In conclusion, Y999 game app is an online casino platform that was recently introduced. It has entertainment,
            fun and earning options. You can play the games like slot machines and fish shooting games. Furthermore there
            are popular categories like cards and live games. These games can also be practiced in the demo mode. Most
            importantly this app focuses on secure play for Pakistani users. On the app there are local wallet payments
            available including JazzCash and EasyPaisa. So if you are looking for a reliable gaming app then this is your
            chance to download Y999 game app.
          </p>
          <div className="flex justify-center">
            <DownloadButton />
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-accent">FAQs</h2>
          <div className="space-y-6">
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 className="text-lg font-semibold text-white mb-2">{f.q}</h3>
                <p className="text-gray-300 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
