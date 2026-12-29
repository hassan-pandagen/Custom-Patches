import type { Metadata } from "next";

// The page is a client component, which cannot export metadata itself.
export const metadata: Metadata = {
  title: "Contact Us | My Custom Patches",
  description: "Any question about custom patches? Call, email or send My Custom Patches a message, or start a live chat.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
