import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { getPublishedBlogs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Radiation Oncology Blog & Patient Education Articles",
  description:
    "Doctor-authored educational articles on IMRT, IGRT, SRS, SBRT, breath-hold radiotherapy, and preparing for cancer care by Dr. Siva Kumar G.",
  alternates: { canonical: "https://drsivakumarg.com/blog" },
};

export const dynamic = "force-dynamic";

export default function BlogListPage() {
  const posts = getPublishedBlogs();

  return (
    <div className="bg-white">
      <section className="bg-[#FAF7FB] border-b border-[#E2E8F0] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-[#64748B] flex items-center gap-2">
            <Link href="/" className="hover:text-[#0F172A]">Home</Link>
            <span>/</span>
            <span className="text-[#0F172A] font-medium">Blog</span>
          </nav>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#0F172A]">
            Oncology Insights &amp; Patient Education
          </h1>
          <p className="text-base text-[#334155] max-w-2xl leading-relaxed">
            Clear, evidence-based articles helping patients and families understand modern radiation
            therapy, preparation steps, and supportive care.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="editorial-card rounded-2xl overflow-hidden flex flex-col group"
              >
                <div className="aspect-[16/9] bg-[#FAF7FB] overflow-hidden">
                  <img
                    src={post.featured_image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-semibold uppercase tracking-wider text-[#0EA5E9]">
                        {post.category}
                      </span>
                      {post.published_at && (
                        <span className="text-[#64748B] inline-flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(post.published_at).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      )}
                    </div>
                    <h2 className="font-display text-xl font-semibold text-[#0F172A] group-hover:text-[#9B528F] leading-snug">
                      {post.title}
                    </h2>
                    <p className="text-sm text-[#334155] leading-relaxed">{post.excerpt}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9B528F]">
                    <span>Read Full Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
