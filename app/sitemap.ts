import type { MetadataRoute } from "next";

import { blogPosts } from "@/lib/blog";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const updated = new Date();

  return [
    {
      url: siteConfig.url,
      lastModified: updated,
      changeFrequency: "weekly",
      priority: 1,
      images: [`${siteConfig.url}/og-image.jpg`],
    },
    {
      url: `${siteConfig.url}${siteConfig.doctors.dermatologist.profilePath}`,
      lastModified: updated,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [`${siteConfig.url}${siteConfig.doctors.dermatologist.image}`],
    },
    {
      url: `${siteConfig.url}/about`,
      lastModified: updated,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${siteConfig.url}/contact`,
      lastModified: updated,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${siteConfig.url}/blog`,
      lastModified: updated,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...blogPosts.map((post) => ({
      url: `${siteConfig.url}/blog/${post.slug}`,
      lastModified: new Date(post.dateModified),
      changeFrequency: "monthly" as const,
      priority: 0.7,
      images: [`${siteConfig.url}${post.image}`],
    })),
  ];
}
