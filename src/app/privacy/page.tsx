import { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_DOMAIN, SITE_NAME, SITE_URL, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${SITE_DOMAIN} — how we handle contact form data and analytics on the Y999 guide site.`,
  alternates: { canonical: `${SITE_URL}/privacy` },
};

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-10 max-w-4xl">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Privacy Policy" }]} />
      <h1 className="text-3xl md:text-4xl font-bold mb-6 text-white">Privacy Policy</h1>
      <div className="bg-secondary rounded-xl p-8 space-y-4 text-gray-300 leading-relaxed">
        <p>Last updated: 8 September 2026</p>
        <p>
          This Privacy Policy explains how {SITE_DOMAIN} (“we”, “us”) handles information when you browse our Y999 guides
          or send a message through the contact form. We are an informational website about the {SITE_NAME} game and are
          not the operator of every third-party payment rail you may use inside the app.
        </p>
        <h2 className="text-xl font-bold text-accent pt-2">Information we collect</h2>
        <p>
          If you use the contact form, we receive the name, email, and message you submit so we can reply. Server logs may
          include IP address, browser type, and requested URLs for security and performance. If Google Analytics is
          enabled on this deployment, it may collect aggregated usage metrics under Google’s terms.
        </p>
        <h2 className="text-xl font-bold text-accent pt-2">How we use information</h2>
        <p>
          Contact details are used only to respond to your enquiry. We do not sell personal information. We do not ask for
          JazzCash PINs, OTP codes, or CNIC photos through this website — never send those to us.
        </p>
        <h2 className="text-xl font-bold text-accent pt-2">Cookies</h2>
        <p>
          Essential cookies may keep the site working. Analytics cookies, if enabled, help us understand which guides are
          useful. You can block cookies in your browser; some features may still work without them.
        </p>
        <h2 className="text-xl font-bold text-accent pt-2">Third-party links</h2>
        <p>
          Download buttons may open external registration or APK destinations. Those sites have their own privacy
          practices. Review them before creating an account or completing a payment.
        </p>
        <h2 className="text-xl font-bold text-accent pt-2">Contact</h2>
        <p>
          Privacy questions:{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="text-accent hover:underline">
            {SUPPORT_EMAIL}
          </a>
        </p>
      </div>
    </div>
  );
}
