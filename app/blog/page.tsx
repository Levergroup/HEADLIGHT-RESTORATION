import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, Clock } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { blogPosts } from "@/lib/data/blog";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";

export const metadata: Metadata = buildMetadata({
  title: "Headlight Restoration Blog | Tips & Guides | ClearBeam Connecticut",
  description:
    "Guides and tips on headlight restoration, Connecticut inspection requirements, and nighttime driving safety from ClearBeam.",
  path: "/blog",
});

export default function BlogIndexPage() {
  return (
    <>
      <section className="bg-navy py-14 text-white md:py-20">
        <div className="container max-w-3xl text-center">
          <h1 className="font-heading text-4xl font-extrabold sm:text-5xl">
            The ClearBeam Blog
          </h1>
          <p className="mt-4 text-lg text-white/80">
            Practical guides on headlight restoration, safety, and
            Connecticut vehicle inspection.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container grid gap-8 md:grid-cols-3">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="flex flex-col rounded-2xl border border-navy/10 bg-surface p-6 shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover"
            >
              <div className="flex items-center gap-3 text-xs text-ink/50">
                <span className="flex items-center gap-1">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {new Date(post.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {post.readingTime}
                </span>
              </div>
              <h2 className="mt-3 font-heading text-lg font-bold text-navy">
                {post.title}
              </h2>
              <p className="mt-2 flex-1 text-sm text-ink/70">{post.excerpt}</p>
              <span className="mt-4 text-sm font-semibold text-accent">
                Read article →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <BreadcrumbSchema items={[{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }]} />
    </>
  );
}
