import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

// SEO Expert Metadata Configuration
export const metadata: Metadata = {
  // --- Terminal Error Fix Start ---
  metadataBase: new URL(
    process.env.NODE_ENV === 'production' 
      ? 'https://www.smtechaisolutions.com' 
      : 'http://localhost:3000'
  ),
  // --- Terminal Error Fix End ---

  title: "SM-OmniAgent | Professional AI Website Audit & Automation",
  description: "SM Technology's advanced AI agent for comprehensive website audits, SEO analysis, UI/UX insights, and competitor automation spying.",
  keywords: ["AI Automation", "Website Audit", "SM Technology", "SEO Analysis", "AI Agent", "Full Stack Development Pakistan"],
  authors: [{ name: "SM Technology Team" }],
  
  // Favicon & Icons
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },

  // Social Media Optimization (OpenGraph)
  openGraph: {
    title: "SM-OmniAgent | AI Business Auditor",
    description: "Analyze your website with our SM-OmniAgent for free and get an automation roadmap.",
    url: "https://www.smtechaisolutions.com", 
    siteName: "SM Technology",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 600,
        alt: "SM Technology AI Audit Tool",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  // Twitter Card Optimization
  twitter: {
    card: "summary_large_image",
    title: "SM-OmniAgent by SM Technology",
    description: "Get your website's post-mortem done by our AI Agent.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Mobile optimization meta tag */}
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </head>
      <body className={`${inter.className} bg-slate-50 text-slate-900 antialiased`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}