import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE } from "@/lib/site";
import { Splash } from "@/components/Splash";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  alternates: { canonical: "/" },
  authors: [{ name: SITE.founder.name, url: SITE.founder.url }],
  openGraph: { type: "website", url: SITE.url, siteName: "wmars", title: SITE.shareTitle, description: SITE.shareDescription, locale: "en_NG", images: [{ url: "/og.jpg", width: 1200, height: 630, type: "image/jpeg", alt: SITE.shareTitle }] },
  twitter: { card: "summary_large_image", title: SITE.shareTitle, description: SITE.shareDescription, images: ["/og.jpg"] },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: "#0A0A0A" };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization", "@id": `${SITE.url}/#org`, name: "wmars", slogan: SITE.mission, url: SITE.url, logo: `${SITE.url}/wmars-logo.svg`,
      description: SITE.description,
      address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
      founder: { "@type": "Person", name: SITE.founder.name, url: SITE.founder.url },
      knowsAbout: ["Fintech", "Agritech", "Food preservation", "Gaming", "Social platforms", "Entertainment"],
      sameAs: [SITE.portfolio, SITE.github, SITE.founder.url],
    },
    { "@type": "WebSite", "@id": `${SITE.url}/#website`, url: SITE.url, name: "wmars", publisher: { "@id": `${SITE.url}/#org` } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><link rel="preconnect" href="https://images.unsplash.com" /><script dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js");try{if(localStorage.getItem("wmars-inv")==="1")document.documentElement.classList.add("inv")}catch(e){}' }} /></head>
      <body>
        <Splash />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:text-black">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
