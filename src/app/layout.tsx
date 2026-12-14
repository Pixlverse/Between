import type { Metadata, Viewport } from "next";
import { Sora } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./sections.css";
import { SvgDefs } from "@/components/illustrations/SvgDefs";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Cursor } from "@/components/ui/Cursor";
import { Header } from "@/components/ui/Header";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { WhatsAppFab } from "@/components/ui/WhatsAppFab";
import { site } from "@/lib/site";
import { structuredData } from "@/lib/structuredData";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "marketing agency Kerala",
    "branding agency Kerala",
    "digital marketing Kochi",
    "business consulting Kerala",
    "social media marketing",
    "SEO Kerala",
    "AEO",
    "GEO",
    "AI search optimisation",
    "website development Kerala",
    "between global",
  ],
  authors: [{ name: "between global", url: site.url }],
  creator: "between global",
  publisher: "between global",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: false },
  category: "business",
};

export const viewport: Viewport = {
  themeColor: "#1B2130",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={sora.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()).replace(/</g, "\\u003c") }}
        />
        <SvgDefs />
        <SmoothScroll>
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <ScrollProgress />
          <Header />
          {children}
          <WhatsAppFab />
          <Cursor />
        </SmoothScroll>
      </body>
    </html>
  );
}
