import type { MetadataRoute } from "next";
import { getAllCancers, getAllTreatments, getPublishedBlogs } from "@/lib/content";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://drsivakumarg.com";
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/radiation-oncology",
    "/treatments",
    "/cancers",
    "/patient-guide",
    "/blog",
    "/contact",
    "/book-appointment",
    "/privacy-policy",
    "/medical-disclaimer",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.85,
  }));

  const treatmentRoutes = getAllTreatments(true).map((t) => ({
    url: `${baseUrl}/treatments/${t.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const cancerRoutes = getAllCancers(true).map((c) => ({
    url: `${baseUrl}/cancers/${c.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const blogRoutes = getPublishedBlogs().map((b) => ({
    url: `${baseUrl}/blog/${b.slug}`,
    lastModified: b.published_at ? new Date(b.published_at) : now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...treatmentRoutes, ...cancerRoutes, ...blogRoutes];
}
