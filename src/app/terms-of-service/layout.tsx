import type { Metadata } from "next";

// The page is a client component, which cannot export metadata itself.
export const metadata: Metadata = {
  title: "Terms of Service | My Custom Patches",
  description: "The terms for ordering from My Custom Patches: artwork rights, digital proofs, production and shipping, returns, refunds and payment.",
};

export default function TermsOfServiceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
