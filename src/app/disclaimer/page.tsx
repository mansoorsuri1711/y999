import { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: `Disclaimer for ${SITE_DOMAIN}: informational Y999 guides only — no income guarantees; play responsibly.`,
  alternates: { canonical: `${SITE_URL}/disclaimer` },
};

export default function DisclaimerPage() {
  return (
    <div className="container mx-auto px-4 py-10 max-w-4xl">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Disclaimer" }]} />
      <h1 className="text-3xl md:text-4xl font-bold mb-6 text-white">Disclaimer</h1>
      <div className="bg-secondary rounded-xl p-8 space-y-4 text-gray-300 leading-relaxed">
        <p>Last updated: 8 September 2026</p>
        <p>
          Content on {SITE_DOMAIN} is for general information about the {SITE_NAME} Android game experience in Pakistan.
          It is not financial, legal, or gambling advice. Real-money play can result in loss of funds.
        </p>
        <p>
          We do not guarantee winnings, bonus eligibility, withdrawal timing, or continuous availability of any game
          title. App features, wallet limits, and promotions can change without notice. Always verify details inside the
          live application before depositing.
        </p>
        <p>
          Download links may point to third-party registration or distribution endpoints. Installing APKs from unknown
          sources carries device security risk. Use official links published on this site, keep your system updated, and
          never share OTPs.
        </p>
        <p>
          You are responsible for complying with the laws that apply where you live. If real-money gaming is restricted
          for you, do not play. By using this website you accept this disclaimer.
        </p>
      </div>
    </div>
  );
}
