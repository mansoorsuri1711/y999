import { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import Breadcrumbs from "@/components/Breadcrumbs";
import DownloadButton from "@/components/DownloadButton";
import { BLOG_POSTS, ROUTES, SITE_NAME, SITE_URL } from "@/lib/site";

const post = BLOG_POSTS[0];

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
    images: [{ url: `${SITE_URL}/y999.webp`, width: 512, height: 512, alt: "Y999 safety review" }],
  },
};

export default function SafeBlog() {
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
    image: `${SITE_URL}/y999.webp`,
    mainEntityOfPage: `${SITE_URL}${ROUTES.blog}/${post.slug}`,
  };

  return (
    <article className="container mx-auto px-4 py-10 max-w-3xl">
      <Script id="blog-safe-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Blog", href: ROUTES.blog },
          { name: post.title },
        ]}
      />
      <h1 className="text-3xl md:text-4xl font-bold mb-4 text-white">{post.title}</h1>
      <p className="text-gray-500 text-sm mb-8">{post.datePublished} · {post.readMins} min read</p>

      <div className="space-y-6 text-gray-300 leading-relaxed">
        <p>
          Searches for “is Y999 safe” usually mix two worries: fake APK clones and whether JazzCash withdrawals actually
          arrive. This article separates device security, payment hygiene, and realistic expectations so you can decide
          with clearer criteria.
        </p>

        <h2 className="text-2xl font-bold text-accent">What “safe” can and cannot mean</h2>
        <p>
          No real-money game is risk-free. Cards and slots can drain a balance quickly. “Safe” here means: you installed
          a known APK source, you did not hand OTPs to strangers, and you understand that losses are possible. It does
          not mean guaranteed profit.
        </p>

        <h2 className="text-2xl font-bold text-accent">Fake APK warning signs</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>Download buttons that jump through unrelated tracker domains with no disclosure</li>
          <li>Apps that ask for accessibility control or SMS forwarding</li>
          <li>Support agents demanding wallet PINs on WhatsApp</li>
          <li>Lookalike sites that only copy competitor headings with typos</li>
        </ul>
        <p>
          Prefer the install path on our{" "}
          <Link href={ROUTES.download} className="text-accent hover:underline">
            Y999 download page
          </Link>
          .
        </p>

        <h2 className="text-2xl font-bold text-accent">Payments and legitimacy checks</h2>
        <p>
          Start with a small JazzCash or EasyPaisa deposit, play briefly, then test a modest withdrawal before scaling
          up. Keep order IDs. If a promoter promises “daily fixed income,” treat that as a red flag — see our{" "}
          <Link href={ROUTES.disclaimer} className="text-accent hover:underline">
            disclaimer
          </Link>
          .
        </p>

        <h2 className="text-2xl font-bold text-accent">Practical habits</h2>
        <p>
          Use your own SIM for registration, enable a screen lock, and separate entertainment money from household bills.
          Read{" "}
          <Link href={`${ROUTES.blog}/y999-tips-common-mistakes-to-avoid`} className="text-accent hover:underline">
            common Y999 mistakes
          </Link>{" "}
          before chasing losses.
        </p>

        <h2 className="text-2xl font-bold text-accent">Bottom line</h2>
        <p>
          Y999 can be used carefully when you control the APK source and wallet hygiene. It is still entertainment with
          financial downside. If that trade-off is wrong for you, do not deposit.
        </p>
      </div>

      <div className="mt-10">
        <DownloadButton size="sm" />
      </div>
    </article>
  );
}
