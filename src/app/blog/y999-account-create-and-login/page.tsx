import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import Breadcrumbs from "@/components/Breadcrumbs";
import DownloadButton from "@/components/DownloadButton";
import { BLOG_POSTS, ROUTES, SITE_NAME, SITE_URL } from "@/lib/site";

const post = BLOG_POSTS[1];

export const metadata: Metadata = {
  title: { absolute: post.title },
  description: post.description,
  alternates: { canonical: `${SITE_URL}${ROUTES.blog}/${post.slug}` },
  openGraph: {
    title: post.title,
    description: post.description,
    url: `${SITE_URL}${ROUTES.blog}/${post.slug}`,
    siteName: SITE_NAME,
    type: "article",
    images: [{ url: `${SITE_URL}/y999-account.webp`, width: 400, height: 711, alt: "Y999 account create and login" }],
  },
};

export default function AccountBlog() {
  const article = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    author: { "@type": "Organization", name: SITE_NAME },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/y999.webp` },
    },
    image: `${SITE_URL}/y999-account.webp`,
    mainEntityOfPage: `${SITE_URL}${ROUTES.blog}/${post.slug}`,
  };

  const howto = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Create a Y999 account and log in",
    step: [
      { "@type": "HowToStep", position: 1, name: "Install Y999", text: "Install the APK and open the app." },
      { "@type": "HowToStep", position: 2, name: "Register", text: "Enter your mobile number, OTP, and password." },
      { "@type": "HowToStep", position: 3, name: "Login", text: "Return later with the same number and password." },
    ],
  };

  return (
    <article className="container mx-auto px-4 py-10 max-w-3xl">
      <Script id="blog-account-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
      <Script id="blog-account-howto" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howto) }} />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Blog", href: ROUTES.blog },
          { name: post.title },
        ]}
      />
      <h1 className="text-3xl md:text-4xl font-bold mb-4 text-white">{post.title}</h1>
      <p className="text-gray-500 text-sm mb-8">{post.datePublished} · {post.readMins} min read</p>

      <figure className="mb-8 max-w-sm">
        <Image
          src="/y999-account.webp"
          alt="Y999 account registration and login screen on Android"
          width={360}
          height={640}
          className="rounded-lg w-full h-auto"
        />
      </figure>

      <div className="space-y-6 text-gray-300 leading-relaxed">
        <p>
          YouTube and forum searches for Y999 registration usually want the same thing: a clean OTP path and a password
          that still works tomorrow. Here is a straightforward flow for Android in Pakistan.
        </p>

        <h2 className="text-2xl font-bold text-accent">Create an account</h2>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            Install from the{" "}
            <Link href={ROUTES.download} className="text-accent hover:underline">
              official download guide
            </Link>
            .
          </li>
          <li>Open Y999 and choose Register / Sign up.</li>
          <li>Enter a mobile number you control (same SIM helps wallet matching).</li>
          <li>Enter the SMS OTP before it expires.</li>
          <li>Set a unique password and store it offline.</li>
        </ol>

        <h2 className="text-2xl font-bold text-accent">Login next time</h2>
        <p>
          Use the same number and password. If the app offers guest play, convert to a full account before depositing so
          you do not lose the balance on reinstall.
        </p>

        <h2 className="text-2xl font-bold text-accent">OTP and password fixes</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>No OTP — wait one minute, check spam SMS folders, confirm signal, resend once.</li>
          <li>Wrong password — use in-app reset; never send passwords to random “agents”.</li>
          <li>Device change — log in with the original number; complete any fresh device checks shown.</li>
        </ul>

        <h2 className="text-2xl font-bold text-accent">After login</h2>
        <p>
          Claim daily extras, then decide whether to{" "}
          <Link href={ROUTES.deposit} className="text-accent hover:underline">
            deposit
          </Link>{" "}
          or explore free chips first. Referral codes are covered in{" "}
          <Link href={`${ROUTES.blog}/y999-referral-code-and-bonuses`} className="text-accent hover:underline">
            this bonuses guide
          </Link>
          .
        </p>
      </div>

      <div className="mt-10">
        <DownloadButton size="sm" />
      </div>
    </article>
  );
}
