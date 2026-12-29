import type { Metadata } from "next";

// The page is a client component, which cannot export metadata itself.
export const metadata: Metadata = {
  title: "All Custom Patch Types | My Custom Patches",
  description: "Browse our complete collection of premium custom patches, from classic embroidery to modern PVC, with the right backing and style for your brand.",
};

export default function CustomPatchesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
