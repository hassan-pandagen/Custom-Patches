import type { Metadata } from "next";

// The page is a client component, which cannot export metadata itself.
export const metadata: Metadata = {
  title: "Privacy Policy | My Custom Patches",
  description: "How My Custom Patches collects, uses and protects your personal data and uploaded artwork, and the privacy rights you have.",
};

export default function PrivacyPolicyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
