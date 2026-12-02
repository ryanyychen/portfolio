import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://uuchen.dev"),
  title: "Yu You Chen | Software Engineer & MSCS Student at USC",
  description:
    "Portfolio of Yu You Chen (Ryan Chen), a USC computer science graduate student specializing in AI, machine learning, and full-stack development. Explore projects and experience.",
  keywords: [
    "Yu You Chen",
    "Ryan Chen",
    "UU",
    "Software Engineer",
    "Computer Science Portfolio",
    "USC MSCS",
    "AI Projects",
    "Machine Learning",
    "Full Stack Developer",
    "Next.js Developer",
    "React Developer",
    "Langchain",
    "OpenAI",
    "Reinforcement Learning",
  ],
  authors: [{ name: "Yu You Chen", url: "https://uuchen.dev/" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Yu You Chen | Software Engineer & MSCS Student",
    description:
      "Explore the portfolio of Yu You Chen (Ryan Chen): AI/ML enthusiast, full-stack developer, and USC MSCS student. Featuring projects in reinforcement learning, legaltech, and more.",
    url: "/",
    siteName: "Yu You Chen Portfolio",
    locale: "en_US",
    images: [
      {
        url: "/Home.png",
        width: 2834,
        height: 1632,
        alt: "Yu You Chen Portfolio Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yu You Chen | Software Engineer & MSCS Student",
    description:
      "Visit Yu You Chen's (Ryan Chen) portfolio showcasing projects in AI, ML, and full-stack development. Currently pursuing an MSCS at USC.",
    images: [{ url: "/Home.png", alt: "Yu You Chen Portfolio Preview" }],
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    
    <html lang="en" data-theme="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Yu You Chen",
              alternateName: ["Ryan Chen", "UU"],
              url: "https://uuchen.dev/",
            }),
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" />
        <link href="https://fonts.googleapis.com/css2?family=Audiowide&family=Italianno&family=Quicksand:wght@300..700&display=swap" rel="stylesheet" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased scrollbar-hide`}
      >
        <div className="h-[100vh] justify-items-center font-[family-name:var(--font-geist-sans)] bg-background scrollbar-hide">
          {children}
        </div>
      </body>
    </html>
  );
}
