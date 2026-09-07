import { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import Breadcrumbs from "@/components/Breadcrumbs";
import DownloadButton from "@/components/DownloadButton";
import { ROUTES, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Withdraw Money from Y999 – JazzCash Guide" },
  description:
    "How to withdraw money from Y999 to JazzCash or EasyPaisa in Pakistan. Cashout steps, limits, and delay fixes.",
  alternates: { canonical: `${SITE_URL}${ROUTES.withdraw}` },
  openGraph: {
    title: "Withdraw Money from Y999 – JazzCash Guide",
    description: "Cash out Y999 winnings to JazzCash or EasyPaisa.",
    url: `${SITE_URL}${ROUTES.withdraw}`,
    siteName: SITE_NAME,
    images: [{ url: `${SITE_URL}/y999.webp`, width: 512, height: 512, alt: "Y999 withdraw guide" }],
  },
};

export default function WithdrawPage() {
  const howto = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to withdraw money from Y999",
    step: [
      { "@type": "HowToStep", position: 1, name: "Open Withdraw", text: "Go to Wallet → Withdraw inside Y999." },
      { "@type": "HowToStep", position: 2, name: "Enter details", text: "Choose JazzCash or EasyPaisa, confirm your number, and enter the PKR amount." },
      { "@type": "HowToStep", position: 3, name: "Submit request", text: "Confirm the request and keep the reference ID until funds arrive." },
    ],
  };

  return (
    <div className="container mx-auto px-4 py-10 max-w-4xl">
      <Script id="withdraw-howto" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howto) }} />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Withdraw Money" }]} />

      <h1 className="text-3xl md:text-4xl font-bold mb-4 text-white">Withdraw Money from Y999 to JazzCash or EasyPaisa</h1>
      <p className="text-gray-300 mb-6 leading-relaxed">
        Cashouts succeed fastest when your wallet number matches the mobile used at registration and any bonus wagering
        rules shown in the app are already cleared.
      </p>

      <section className="bg-secondary rounded-xl p-6 mb-8">
        <h2 className="text-2xl font-bold text-accent mb-4">Withdrawal steps</h2>
        <ol className="list-decimal pl-5 space-y-3 text-gray-300">
          <li>Open Wallet → Withdraw.</li>
          <li>Select JazzCash or EasyPaisa.</li>
          <li>Confirm the payout number and amount (respect on-screen min/max).</li>
          <li>Submit and save the reference ID.</li>
          <li>Check your wallet SMS when processing completes.</li>
        </ol>
      </section>

      <section className="bg-secondary rounded-xl p-6 mb-8">
        <h2 className="text-2xl font-bold text-accent mb-4">Common delay reasons</h2>
        <ul className="list-disc pl-5 space-y-2 text-gray-300">
          <li>Bonus turnover not finished</li>
          <li>Name or CNIC verification still pending</li>
          <li>Peak-hour wallet queues</li>
          <li>Mismatched wallet number vs account phone</li>
        </ul>
      </section>

      <p className="text-gray-300 mb-6">
        Need to top up first? See{" "}
        <Link href={ROUTES.deposit} className="text-accent hover:underline">deposit money in Y999</Link>. Safety checklist:{" "}
        <Link href={`${ROUTES.blog}/is-y999-safe-real-or-fake-pakistan`} className="text-accent hover:underline">
          is Y999 safe in Pakistan
        </Link>
        .
      </p>
      <DownloadButton size="sm" />
    </div>
  );
}
