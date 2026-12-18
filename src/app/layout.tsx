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
    
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "ProfilePage",
                  "@id": "https://uuchen.dev/#profile",
                  url: "https://uuchen.dev/",
                  name: "Yu You Chen | Software Engineer & MSCS Student at USC",
                  mainEntity: { "@id": "https://uuchen.dev/#person" },
                },
                {
                  "@type": "Person",
                  "@id": "https://uuchen.dev/#person",
                  name: "Yu You Chen",
                  alternateName: ["Ryan Chen"],
                  url: "https://uuchen.dev/",
                  sameAs: [
                    "https://www.linkedin.com/in/yuyouchen",
                    "https://github.com/ryanyychen",
                  ],
                },
              ],
            }),
          }}
        />
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var t=localStorage.getItem('theme');document.documentElement.classList.toggle('dark',t==='dark'||((!t||t==='system')&&window.matchMedia('(prefers-color-scheme: dark)').matches))}catch(e){document.documentElement.classList.toggle('dark',window.matchMedia('(prefers-color-scheme: dark)').matches)}})()` }} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
