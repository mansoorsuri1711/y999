import { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import Breadcrumbs from "@/components/Breadcrumbs";
import DownloadButton from "@/components/DownloadButton";
import { BLOG_POSTS, ROUTES, SITE_NAME, SITE_URL } from "@/lib/site";

const post = BLOG_POSTS[3];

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
    images: [{ url: `${SITE_URL}/y999-game.webp`, width: 400, height: 711, alt: "Y999 gameplay tips" }],
  },
};

export default function TipsBlog() {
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
    image: `${SITE_URL}/y999-game.webp`,
    mainEntityOfPage: `${SITE_URL}${ROUTES.blog}/${post.slug}`,
  };

  return (
    <article className="container mx-auto px-4 py-10 max-w-3xl">
      <Script id="blog-tips-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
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
          Forum posts titled “common Y999 mistakes” and Urdu tip videos share a theme: players lose more from habits than
          from a single unlucky hand. Use these checks before your next session.
        </p>

        <h2 className="text-2xl font-bold text-accent">Mistake 1: Skipping low tables</h2>
        <p>
          Jumping to high stakes with a thin JazzCash balance ends sessions fast. Learn payout patterns on smaller rooms
          first, then step up only with a planned bankroll slice.
        </p>

        <h2 className="text-2xl font-bold text-accent">Mistake 2: Ignoring daily rewards</h2>
        <p>
          Login chips and tasks are easy value. Claiming them before depositing reduces pressure to “make back” every
          rupee immediately.
        </p>

        <h2 className="text-2xl font-bold text-accent">Mistake 3: Chasing losses</h2>
        <p>
          Doubling stakes after a bad run is the classic wipeout. Set a daily stop-loss in PKR and close the app when you
          hit it — even if a friend is still playing.
        </p>

        <h2 className="text-2xl font-bold text-accent">Mistake 4: Mixing bonus cash with withdrawable cash</h2>
        <p>
          Some rewards need turnover. Check the bonus centre before you{" "}
          <Link href={ROUTES.withdraw} className="text-accent hover:underline">
            request a withdrawal
          </Link>
          . Details:{" "}
          <Link href={`${ROUTES.blog}/y999-referral-code-and-bonuses`} className="text-accent hover:underline">
            referral and bonuses guide
          </Link>
          .
        </p>

        <h2 className="text-2xl font-bold text-accent">Mistake 5: Sideloading random APKs</h2>
        <p>
          Mirror sites redistribute outdated or malicious packages. Stick to{" "}
          <Link href={ROUTES.download} className="text-accent hover:underline">
            our download instructions
          </Link>{" "}
          and read{" "}
          <Link href={`${ROUTES.blog}/is-y999-safe-real-or-fake-pakistan`} className="text-accent hover:underline">
            the safety article
          </Link>
          .
        </p>

        <h2 className="text-2xl font-bold text-accent">Positive habits</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>Time-box sessions (for example 30–45 minutes)</li>
          <li>Withdraw small wins occasionally instead of letting the whole balance ride</li>
          <li>Keep OTP and wallet PIN private</li>
          <li>Update the APK when this site publishes a new build note</li>
        </ul>
      </div>

      <div className="mt-10">
        <DownloadButton size="sm" />
      </div>
    </article>
  );
}
