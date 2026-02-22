import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected work — hover to play, click to open on YouTube.",
};

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
