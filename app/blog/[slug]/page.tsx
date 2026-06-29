import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Clock } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { blogPosts, getPostBySlug } from "@/lib/data/blog";
import { BlogContent } from "@/components/sections/BlogContent";
import { BlogPostingSchema } from "@/components/seo/BlogPostingSchema";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";

interface BlogPostPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: BlogPostPageProps): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) {
    return buildMetadata({
      title: "Post Not Found | ClearBeam Blog",
      description: "This blog post could not be found.",
      path: `/blog/${params.slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: `${post.title} | ClearBeam Blog`,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
  });
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = getPostBySlug(params.slug);
  if (!post) return notFound();

  return (
    <>
      <section className="bg-navy py-14 text-white md:py-20">
        <div className="container max-w-2xl">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/60">
            <Link href="/" className="hover:text-white">
              Home
            </Link>{" "}
            /{" "}
            <Link href="/blog" className="hover:text-white">
              Blog
            </Link>
          </nav>
          <h1 className="font-heading text-3xl font-extrabold sm:text-4xl">
            {post.title}
          </h1>
          <div className="mt-4 flex items-center gap-4 text-sm text-white/60">
            <span className="flex items-center gap-1">
              <CalendarDays className="h-4 w-4" />
              {new Date(post.date).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {post.readingTime}
            </span>
          </div>
        </div>
      </section>

      <article className="section-padding bg-white">
        <div className="container max-w-2xl">
          <BlogContent blocks={post.content} />

          <div className="mt-12 rounded-2xl bg-navy p-8 text-center text-white">
            <h2 className="font-heading text-xl font-bold">
              Ready to See Crystal Clear Headlights?
            </h2>
            <p className="mt-2 text-white/70">
              Book your mobile restoration appointment anywhere in Connecticut.
            </p>
            <Link
              href="/book"
              className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-gold px-8 py-3 font-bold text-navy shadow-card transition-transform hover:scale-105"
            >
              Book My Appointment
            </Link>
          </div>
        </div>
      </article>

      <BlogPostingSchema post={post} />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />
    </>
  );
}
