import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import Breadcrumbs from "@/components/Breadcrumbs";
import DownloadButton from "@/components/DownloadButton";
import { BLOG_POSTS, ROUTES, SITE_NAME, SITE_URL } from "@/lib/site";

const post = BLOG_POSTS[2];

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
    images: [{ url: `${SITE_URL}/y999-referral-program.webp`, width: 400, height: 711, alt: "Y999 referral and bonuses" }],
  },
};

export default function BonusBlog() {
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
    image: `${SITE_URL}/y999-referral-program.webp`,
    mainEntityOfPage: `${SITE_URL}${ROUTES.blog}/${post.slug}`,
  };

  return (
    <article className="container mx-auto px-4 py-10 max-w-3xl">
      <Script id="blog-bonus-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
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
          src="/y999-referral-program.webp"
          alt="Y999 referral program screen with invite rewards"
          width={360}
          height={640}
          className="rounded-lg w-full h-auto"
        />
      </figure>

      <div className="space-y-6 text-gray-300 leading-relaxed">
        <p>
          TikTok and forum threads about Y999 invitation codes often skip the fine print. Bonuses help — but only when
          you understand turnover, expiry, and which games count.
        </p>

        <h2 className="text-2xl font-bold text-accent">Common bonus types</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong className="text-white">Welcome package</strong> — credited after register or first deposit; check the banner date.
          </li>
          <li>
            <strong className="text-white">Daily login</strong> — small chips or spins for opening the app on consecutive days.
          </li>
          <li>
            <strong className="text-white">Deposit match</strong> — percentage boost that usually needs wagering before cashout.
          </li>
          <li>
            <strong className="text-white">Referral / invite code</strong> — rewards when friends register with your code and meet play conditions.
          </li>
        </ul>

        <h2 className="text-2xl font-bold text-accent">How to use a referral code</h2>
        <ol className="list-decimal pl-5 space-y-2">
          <li>Ask your friend for their invite code before you finish registration if the form requires it.</li>
          <li>Enter the code exactly — extra spaces break many forms.</li>
          <li>Complete any minimum play or deposit rule shown in the referral centre.</li>
          <li>Track rewards in the referral / bonus wallet tab, not only the main cash balance.</li>
        </ol>

        <h2 className="text-2xl font-bold text-accent">Avoid wasting rewards</h2>
        <p>
          Do not blow a deposit bonus on the highest-volatility slot in one spin. Clear wagering on games the rules allow,
          then{" "}
          <Link href={ROUTES.withdraw} className="text-accent hover:underline">
            withdraw
          </Link>{" "}
          only after the app marks the bonus complete. For funding steps, see{" "}
          <Link href={ROUTES.deposit} className="text-accent hover:underline">
            deposit money in Y999
          </Link>
          .
        </p>

        <h2 className="text-2xl font-bold text-accent">Reality check</h2>
        <p>
          Referral income depends on friends who actually play. It is not a salary. Campaign rates change — trust the
          live screen over old screenshots.
        </p>
      </div>

      <div className="mt-10">
        <DownloadButton size="sm" />
      </div>
    </article>
  );
}
