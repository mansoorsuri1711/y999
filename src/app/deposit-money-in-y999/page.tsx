import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import Breadcrumbs from "@/components/Breadcrumbs";
import DownloadButton from "@/components/DownloadButton";
import { ROUTES, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Deposit Money in Y999 – JazzCash & EasyPaisa" },
  description:
    "How to deposit money in Y999 with JazzCash and EasyPaisa in Pakistan. Step-by-step wallet top-up and common payment fixes.",
  alternates: { canonical: `${SITE_URL}${ROUTES.deposit}` },
  openGraph: {
    title: "Deposit Money in Y999 – JazzCash & EasyPaisa",
    description: "Top up your Y999 wallet with JazzCash or EasyPaisa.",
    url: `${SITE_URL}${ROUTES.deposit}`,
    siteName: SITE_NAME,
    images: [{ url: `${SITE_URL}/y999-deposit-money.webp`, width: 400, height: 711, alt: "Y999 deposit screen" }],
  },
};

export default function DepositPage() {
  const howto = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to deposit money in Y999",
    step: [
      { "@type": "HowToStep", position: 1, name: "Open Wallet", text: "Log into Y999 and open the Wallet or Deposit menu." },
      { "@type": "HowToStep", position: 2, name: "Choose method", text: "Select JazzCash or EasyPaisa and enter the amount in PKR." },
      { "@type": "HowToStep", position: 3, name: "Confirm payment", text: "Approve the payment in your wallet app, then return to Y999 to refresh the balance." },
    ],
  };

  return (
    <div className="container mx-auto px-4 py-10 max-w-4xl">
      <Script id="deposit-howto" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howto) }} />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Deposit Money" }]} />

      <h1 className="text-3xl md:text-4xl font-bold mb-4 text-white">Deposit Money in Y999 with Local Wallets</h1>
      <p className="text-gray-300 mb-6 leading-relaxed">
        Funding Y999 is designed around Pakistani mobile wallets. Use the same number you registered with whenever
        possible so name checks stay clean and support can trace your order ID faster.
      </p>

      <figure className="mb-8 max-w-sm">
        <Image
          src="/y999-deposit-money.webp"
          alt="Y999 deposit money screen showing JazzCash and EasyPaisa options"
          width={360}
          height={640}
          className="rounded-lg w-full h-auto"
        />
        <figcaption className="text-gray-400 text-sm mt-2">Deposit screen inside Y999</figcaption>
      </figure>

      <section className="bg-secondary rounded-xl p-6 mb-8">
        <h2 className="text-2xl font-bold text-accent mb-4">Step-by-step deposit</h2>
        <ol className="list-decimal pl-5 space-y-3 text-gray-300">
          <li>Open Y999 and tap Wallet → Deposit.</li>
          <li>Pick JazzCash or EasyPaisa (or bank if listed).</li>
          <li>Enter an amount at or above the on-screen minimum.</li>
          <li>Confirm in your wallet app when prompted, then return to Y999.</li>
          <li>Pull to refresh Wallet until the balance updates.</li>
        </ol>
      </section>

      <section className="bg-secondary rounded-xl p-6 mb-8">
        <h2 className="text-2xl font-bold text-accent mb-4">If the deposit does not show</h2>
        <ul className="list-disc pl-5 space-y-2 text-gray-300">
          <li>Check the wallet SMS for a successful debit.</li>
          <li>Wait a few minutes on peak hours, then relaunch the app.</li>
          <li>Screenshot the order ID and contact in-app support.</li>
          <li>Do not send money to personal accounts advertised outside the official wallet screen.</li>
        </ul>
      </section>

      <p className="text-gray-300 mb-6">
        Ready to cash out later? Follow the{" "}
        <Link href={ROUTES.withdraw} className="text-accent hover:underline">Y999 withdrawal guide</Link>. Need the APK first?{" "}
        <Link href={ROUTES.download} className="text-accent hover:underline">Download Y999</Link>.
      </p>
      <DownloadButton size="sm" />
    </div>
  );
}
