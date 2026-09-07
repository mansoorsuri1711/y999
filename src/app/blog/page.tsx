import Link from "next/link";
import { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { BLOG_POSTS, ROUTES, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Y999 Blog – Safety, Login, Bonuses & Tips",
  description:
    "Search-focused Y999 guides: safety review, account login, referral bonuses, and gameplay mistakes to avoid in Pakistan.",
  alternates: { canonical: `${SITE_URL}${ROUTES.blog}` },
};

export default function BlogIndex() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Blog" }]} />
      <h1 className="text-3xl md:text-4xl font-bold mb-4 text-accent">Y999 Blog</h1>
      <p className="text-gray-300 mb-10 text-lg">
        Four practical articles that match what players actually search — safety, account setup, referrals, and tips.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.slug}
            className="bg-secondary px-8 py-8 rounded-lg border border-gray-800 hover:border-accent transition-colors"
          >
            <h2 className="text-2xl font-bold mb-3 text-white">{post.title}</h2>
            <p className="text-gray-300 mb-4">{post.description}</p>
            <p className="text-sm text-gray-500 mb-4">
              {post.datePublished} · {post.readMins} min read
            </p>
            <Link href={`${ROUTES.blog}/${post.slug}`} className="text-accent hover:underline font-semibold">
              Read article →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
