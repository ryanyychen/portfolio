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
  title: "Yu You Chen (Ryan Chen) | Software Engineer & USC MSCS",
  description:
    "Yu You Chen (Ryan Chen), USC MSCS student and software engineer building AI, full-stack applications, and Kubernetes infrastructure. Explore projects and experience.",
  authors: [{ name: "Yu You Chen", url: "https://uuchen.dev/" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Yu You Chen (Ryan Chen) | Software Engineer & USC MSCS",
    description:
      "Yu You Chen (Ryan Chen), USC MSCS student and software engineer building AI, full-stack applications, and Kubernetes infrastructure. Explore projects and experience.",
    url: "/",
    siteName: "Yu You Chen Portfolio",
    locale: "en_US",
    images: [
      {
        url: "/social-card.png",
        width: 1200,
        height: 630,
        alt: "Yu You Chen (Ryan Chen) — Software Engineer and USC MSCS student. AI, full-stack development, and infrastructure. uuchen.dev.",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yu You Chen (Ryan Chen) | Software Engineer & USC MSCS",
    description:
      "Yu You Chen (Ryan Chen), USC MSCS student and software engineer building AI, full-stack applications, and Kubernetes infrastructure. Explore projects and experience.",
    images: [{ url: "/social-card.png", alt: "Yu You Chen (Ryan Chen) — Software Engineer and USC MSCS student. AI, full-stack development, and infrastructure. uuchen.dev." }],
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
                  name: "Yu You Chen (Ryan Chen) | Software Engineer & USC MSCS",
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
