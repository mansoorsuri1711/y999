'use client';

import Link from 'next/link';
import { BLOG_POSTS, ROUTES } from '@/lib/site';

const links = BLOG_POSTS.map((p) => ({
  name: p.title,
  href: `${ROUTES.blog}/${p.slug}`,
}));

export default function BlogCategoryDropdown() {
  return (
    <div className="flex flex-wrap gap-3">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="text-sm text-gray-300 hover:text-accent border border-gray-700 rounded-full px-4 py-2 transition-colors"
        >
          {link.name}
        </Link>
      ))}
    </div>
  );
}
