import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Industrial Safety Company | AEGIS Warehouse Protection",
  description: "Learn about AEGIS Industrial Safety and our warehouse rack protection, barrier, and bollard manufacturing capabilities.",
  alternates: { canonical: "https://100guards.com/about" },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) { return children; }
