import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import DownloadButton from "@/components/DownloadButton";
import Breadcrumbs from "@/components/Breadcrumbs";
import { APP, ROUTES, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Download Y999 APK for Android – Latest Version" },
  description:
    "Download Y999 APK free for Android in Pakistan. Install steps, system requirements, and JazzCash-ready wallet access.",
  alternates: { canonical: `${SITE_URL}${ROUTES.download}` },
  openGraph: {
    title: "Download Y999 APK for Android – Latest Version",
    description: "Get the latest Y999 APK with clear Android install steps for Pakistan.",
    url: `${SITE_URL}${ROUTES.download}`,
    siteName: SITE_NAME,
    images: [{ url: `${SITE_URL}/y999.webp`, width: 512, height: 512, alt: "Download Y999 APK" }],
  },
};

export default function DownloadPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "Y999",
        operatingSystem: APP.os,
        applicationCategory: "GameApplication",
        offers: { "@type": "Offer", price: APP.price, priceCurrency: APP.currency },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: APP.ratingValue,
          ratingCount: APP.ratingCount,
          bestRating: "5",
        },
        downloadUrl: `${SITE_URL}${ROUTES.download}`,
        softwareVersion: APP.version,
        fileSize: APP.size,
      },
      {
        "@type": "HowTo",
        name: "Install Y999 APK on Android",
        step: [
          { "@type": "HowToStep", position: 1, name: "Tap Download Now", text: "Use the button on this page to start the Y999 APK download." },
          { "@type": "HowToStep", position: 2, name: "Allow unknown apps", text: "Enable install permission for your browser in Android settings." },
          { "@type": "HowToStep", position: 3, name: "Open the APK", text: "Install from Downloads and launch Y999 to register." },
        ],
      },
    ],
  };

  return (
    <div className="container mx-auto px-4 py-10 max-w-4xl">
      <Script id="download-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Download Y999" }]} />

      <h1 className="text-3xl md:text-4xl font-bold mb-4 text-white">Download Y999 APK for Android</h1>
      <p className="text-gray-300 mb-6 leading-relaxed">
        This page is the install hub for Y999 on Android. Grab the current build ({APP.version}, {APP.size}), allow the
        one-time unknown-source permission, and open the app to create your account.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-4 mb-8">
        <DownloadButton href="/" />
        <p className="text-sm text-gray-400">
          {APP.ratingValue} ★ · {Number(APP.ratingCount).toLocaleString()} ratings · Free · Android · Game
        </p>
      </div>

      <figure className="mb-10 max-w-xs">
        <Image src="/y999.webp" alt="Y999 APK download icon for Android Pakistan" width={240} height={240} className="object-contain" priority />
      </figure>

      <section className="bg-secondary rounded-xl p-6 mb-8">
        <h2 className="text-2xl font-bold text-accent mb-4">System requirements</h2>
        <ul className="text-gray-300 space-y-2 list-disc pl-5">
          <li>OS: {APP.os}</li>
          <li>Storage: at least {APP.size} free plus cache space</li>
          <li>Network: stable mobile data or Wi-Fi for OTP and payments</li>
          <li>Wallet app: JazzCash or EasyPaisa installed if you plan real-money play</li>
        </ul>
      </section>

      <section className="bg-secondary rounded-xl p-6 mb-8">
        <h2 className="text-2xl font-bold text-accent mb-4">Android install steps</h2>
        <ol className="list-decimal pl-5 space-y-3 text-gray-300">
          <li>Tap Download Now and wait until the APK finishes saving.</li>
          <li>Open Settings → Apps → Special access → Install unknown apps → allow your browser.</li>
          <li>Open the Y999 APK from Notifications or Files, then tap Install.</li>
          <li>Launch the app, register with your phone number, and verify the OTP.</li>
        </ol>
      </section>

      <section className="bg-secondary rounded-xl p-6 mb-8">
        <h2 className="text-2xl font-bold text-accent mb-4">After install</h2>
        <p className="text-gray-300 mb-3">
          Claim any welcome extras, then read how to{" "}
          <Link href={ROUTES.deposit} className="text-accent hover:underline">add funds</Link> or{" "}
          <Link href={ROUTES.withdraw} className="text-accent hover:underline">cash out PKR</Link>. Prefer a larger screen? Try{" "}
          <Link href={ROUTES.pc} className="text-accent hover:underline">Y999 on PC via emulator</Link>.
        </p>
      </section>

      <div className="text-center py-6">
        <DownloadButton href="/" label="DOWNLOAD Y999 APK" />
      </div>
    </div>
  );
}
