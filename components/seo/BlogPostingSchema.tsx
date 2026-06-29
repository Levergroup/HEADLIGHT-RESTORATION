import { JsonLd } from "./JsonLd";
import { BUSINESS_NAME, SITE_URL } from "@/lib/constants";
import type { BlogPost } from "@/lib/data/blog";

export function BlogPostingSchema({ post }: { post: BlogPost }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: {
      "@type": "Organization",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: BUSINESS_NAME,
    },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  };

  return <JsonLd data={data} />;
}
