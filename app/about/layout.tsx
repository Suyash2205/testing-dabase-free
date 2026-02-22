import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Professional bio, skills, and experience timeline.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
