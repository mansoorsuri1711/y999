import { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import DownloadButton from "@/components/DownloadButton";
import { ROUTES, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Y999 for PC – Play on Windows Emulator" },
  description:
    "How to run Y999 on PC with an Android emulator. Windows setup tips for Pakistani players who prefer a larger screen.",
  alternates: { canonical: `${SITE_URL}${ROUTES.pc}` },
  openGraph: {
    title: "Y999 for PC – Play on Windows Emulator",
    description: "Play Y999 on Windows using a trusted Android emulator.",
    url: `${SITE_URL}${ROUTES.pc}`,
    siteName: SITE_NAME,
    images: [{ url: `${SITE_URL}/y999.webp`, width: 512, height: 512, alt: "Y999 for PC" }],
  },
};

export default function PcPage() {
  return (
    <div className="container mx-auto px-4 py-10 max-w-4xl">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Y999 for PC" }]} />

      <h1 className="text-3xl md:text-4xl font-bold mb-4 text-white">Play Y999 on PC with an Android Emulator</h1>
      <p className="text-gray-300 mb-6 leading-relaxed">
        Y999 ships as an Android APK. On Windows you can still play by installing a reputable emulator, then sideloading
        the same APK used on phones. This keeps JazzCash flows available through the emulated Android environment.
      </p>

      <section className="bg-secondary rounded-xl p-6 mb-8">
        <h2 className="text-2xl font-bold text-accent mb-4">PC setup outline</h2>
        <ol className="list-decimal pl-5 space-y-3 text-gray-300">
          <li>Install a well-known Android emulator on Windows (enable virtualization in BIOS if required).</li>
          <li>
            Download the Y999 APK from our{" "}
            <Link href={ROUTES.download} className="text-accent hover:underline">
              download page
            </Link>
            .
          </li>
          <li>Drag the APK into the emulator or use its install APK tool.</li>
          <li>Register or log in exactly as you would on a phone.</li>
          <li>Complete deposits from the emulated browser/wallet flow when prompted.</li>
        </ol>
      </section>

      <section className="bg-secondary rounded-xl p-6 mb-8">
        <h2 className="text-2xl font-bold text-accent mb-4">PC tips</h2>
        <ul className="list-disc pl-5 space-y-2 text-gray-300">
          <li>Allocate enough RAM in emulator settings for smooth lobby scrolling.</li>
          <li>Use a wired connection if mobile OTP SMS is delayed on Wi-Fi calling.</li>
          <li>Keep the emulator updated; outdated images break WebView payment pages.</li>
        </ul>
      </section>

      <DownloadButton size="sm" label="GET Y999 APK" />
    </div>
  );
}
