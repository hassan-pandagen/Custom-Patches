import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/data/blogs";
import { SITE_URL } from "@/lib/site";

// Add new pages here. Blog posts are added automatically.
const PAGES = [
  "/",
  "/about",
  "/contact",
  "/blog",
  "/custom-patches",
  "/custom-patches/custom-embroidered-patches",
  "/custom-patches/custom-chenille-patches",
  "/custom-patches/custom-pvc-patches",
  "/custom-patches/custom-woven-patches",
  "/custom-patches/custom-leather-patches",
  "/custom-patches/custom-printed-patches",
  "/custom-patches/custom-3d-embroidery-transfer",
  "/custom-patches/custom-sequin-patch",
  "/privacy-policy",
  "/terms-of-service",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map((path) => ({ url: `${SITE_URL}${path}` })),
    // A post with no text yet is left out until it is written
    ...BLOG_POSTS.filter((post) => post.content.trim()).map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: post.publishDate,
    })),
  ];
}
