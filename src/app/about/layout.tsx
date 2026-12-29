import type { Metadata } from "next";

// The page is a client component, which cannot export metadata itself.
export const metadata: Metadata = {
  title: "About Us | My Custom Patches",
  description: "My Custom Patches helps clothing brands, from garage startups to established fashion houses, stand out with premium custom patches. See how we work.",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
