import { SITE_URL } from "@/lib/site";

type BlogPostSchemaProps = {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
};

export default function BlogPostSchema({
  title,
  description,
  url,
  datePublished,
  dateModified,
  image = `${SITE_URL}/y999.webp`,
}: BlogPostSchemaProps) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    datePublished,
    dateModified: dateModified || datePublished,
    image,
    mainEntityOfPage: url.startsWith("http") ? url : `${SITE_URL}${url}`,
    author: { "@type": "Organization", name: "Y999", url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: "Y999",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/y999.webp` },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
