import { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_DOMAIN, SITE_NAME, SITE_URL, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Y999 Games Pakistan",
  description:
    "About y9999games.com.pk — independent guides for the Y999 Android game APK, downloads, wallets, and player safety in Pakistan.",
  alternates: { canonical: `${SITE_URL}/about-us` },
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-10 max-w-4xl">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "About Us" }]} />
      <h1 className="text-3xl md:text-4xl font-bold mb-6 text-white">About {SITE_NAME}</h1>
      <div className="bg-secondary rounded-xl p-8 space-y-4 text-gray-300 leading-relaxed">
        <p>
          {SITE_DOMAIN} publishes practical English guides for Pakistani players researching the Y999 Android game APK.
          We focus on download steps, JazzCash and EasyPaisa wallet flows, account help, and clear safety notes — not
          income guarantees.
        </p>
        <p>
          Content is written and reviewed for this brand property. Screenshots and filenames match the pages they appear
          on. When wallet limits or bonus rules change in the live app, treat the in-app screens as authoritative and use
          our guides as orientation.
        </p>
        <p>
          Questions about the website (not in-app transactions) can go to{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="text-accent hover:underline">
            {SUPPORT_EMAIL}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
