import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
const inter = Inter({ subsets: ["latin"] });
export const metadata: Metadata = {
  title: "AI Money Machine — Turn AI Into Income",
  description: "The complete system for making money with AI. From side hustle to full-time income. 3 tiers for every level.",
  openGraph: { title: "AI Money Machine — Turn AI Into Income", description: "The complete system for making money with AI.", type: "website" },
  twitter: { card: "summary_large_image", title: "AI Money Machine — Turn AI Into Income" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.className} bg-gray-950 text-white antialiased`}>{children}</body>
    </html>
  );
}
