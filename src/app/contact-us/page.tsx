import { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactForm from "@/components/ContactForm";
import { SITE_URL, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Y999 Support",
  description: "Contact y9999games.com.pk for website help. For in-app deposits and logins, use Y999 customer support with your order ID.",
  alternates: { canonical: `${SITE_URL}/contact-us` },
};

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-10 max-w-4xl">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Contact Us" }]} />
      <h1 className="text-3xl md:text-4xl font-bold mb-4 text-white">Contact Us</h1>
      <p className="text-gray-300 mb-8 leading-relaxed">
        Use this form for questions about guides on this website. For wallet credits, OTP issues, or account bans, open
        Y999 in-app support and attach screenshots plus the transaction time.
      </p>
      <p className="text-gray-300 mb-8">
        Email:{" "}
        <a href={`mailto:${SUPPORT_EMAIL}`} className="text-accent hover:underline">
          {SUPPORT_EMAIL}
        </a>
      </p>
      <ContactForm />
    </div>
  );
}
