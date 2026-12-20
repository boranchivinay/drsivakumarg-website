import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Share2 } from "lucide-react";
import { getBlogBySlug } from "@/lib/content";
import { JsonLd } from "@/components/seo/JsonLd";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.seo_title || post.title,
    description: post.seo_description || post.excerpt,
    alternates: { canonical: `https://drsivakumarg.com/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.featured_image }],
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const shareUrl = `https://drsivakumarg.com/blog/${post.slug}`;
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(post.title);

  // Simple clean markdown-like paragraph/heading rendering
  const blocks = post.content.split(/\n\n+/).map((block) => block.trim()).filter(Boolean);

  return (
    <article className="bg-white">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.excerpt,
          image: `https://drsivakumarg.com${post.featured_image}`,
          datePublished: post.published_at || new Date().toISOString(),
          author: {
            "@type": "Person",
            name: "Dr. Siva Kumar G",
          },
          publisher: {
            "@type": "Organization",
            name: "Dr. Siva Kumar G — Radiation Oncology",
          },
        }}
      />

      <header className="bg-[#FAF7FB] border-b border-[#E2E8F0] py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9B528F] hover:text-[#0F172A]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Articles</span>
          </Link>
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-semibold uppercase tracking-wider text-[#0EA5E9]">
              {post.category}
            </span>
            {post.published_at && (
              <span className="text-[#64748B] inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {new Date(post.published_at).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            )}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0F172A] leading-tight">
            {post.title}
          </h1>
          <p className="text-base sm:text-lg text-[#334155] leading-relaxed">{post.excerpt}</p>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
        <div className="rounded-3xl overflow-hidden border border-[#E2E8F0]">
          <img
            src={post.featured_image}
            alt={post.title}
            className="w-full h-[260px] sm:h-[420px] object-cover"
          />
        </div>

        <div className="space-y-5 text-[#334155] leading-relaxed text-base">
          {blocks.map((block, idx) => {
            if (block.startsWith("## ")) {
              return (
                <h2 key={idx} className="font-display text-2xl sm:text-3xl font-semibold text-[#0F172A] pt-4">
                  {block.replace(/^##\s+/, "")}
                </h2>
              );
            }
            if (block.startsWith("### ")) {
              return (
                <h3 key={idx} className="font-display text-xl font-semibold text-[#0F172A] pt-2">
                  {block.replace(/^###\s+/, "")}
                </h3>
              );
            }
            if (block.startsWith("- ")) {
              const items = block.split("\n").map((l) => l.replace(/^-\s+/, ""));
              return (
                <ul key={idx} className="list-disc pl-6 space-y-2">
                  {items.map((item, i) => (
                    <li key={i}>{item.replace(/\*\*/g, "")}</li>
                  ))}
                </ul>
              );
            }
            return <p key={idx}>{block.replace(/\*\*/g, "")}</p>;
          })}
        </div>

        {/* Tags & Social Share */}
        <div className="pt-8 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-3 py-1 rounded-full bg-[#FAF7FB] border border-[#E2E8F0] text-[#334155]"
              >
                #{tag}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1 text-[#64748B] font-medium">
              <Share2 className="w-3.5 h-3.5" /> Share:
            </span>
            <a
              href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-full bg-[#FAF7FB] border border-[#E2E8F0] hover:border-[#0EA5E9] text-[#0F172A]"
            >
              WhatsApp
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-full bg-[#FAF7FB] border border-[#E2E8F0] hover:border-[#9B528F] text-[#0F172A]"
            >
              LinkedIn
            </a>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-full bg-[#FAF7FB] border border-[#E2E8F0] hover:border-[#9B528F] text-[#0F172A]"
            >
              Facebook
            </a>
          </div>
        </div>

        {/* CTA */}
        <div className="p-8 rounded-3xl bg-[#FAF7FB] border border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-xl font-semibold text-[#0F172A]">
              Have questions about your treatment plan?
            </h3>
            <p className="text-sm text-[#334155] mt-1">
              Schedule a personalized consultation with Dr. Siva Kumar G at Omega Hospitals, Hyderabad.
            </p>
          </div>
          <Link
            href="/book-appointment"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#9B528F] text-white text-sm font-medium hover:bg-[#7A3E72] shrink-0"
          >
            Book Appointment
          </Link>
        </div>
      </div>
    </article>
  );
}
