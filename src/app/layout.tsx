import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Sports Marketing Generator",
  description: "Marketing campaigns, fan engagement strategies, and sponsorship content for sports brands",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-900 text-white min-h-screen">{children}</body>
    </html>
  );
}
