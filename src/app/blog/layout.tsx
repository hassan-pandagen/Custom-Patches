import type { Metadata } from "next";

// The page is a client component, which cannot export metadata itself.
export const metadata: Metadata = {
  title: "Custom Patch Guides & Insights | My Custom Patches",
  description: "Expert guides, comparisons and design tips to help your clothing brand thrive with custom patches.",
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
