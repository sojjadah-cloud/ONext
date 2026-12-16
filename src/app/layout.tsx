import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { site } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | اكتشف المواهب الطلابية العُمانية`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: "website", locale: "ar_OM", siteName: site.name, title: site.name, description: site.description, images: ["/brand/onext-logo.png"] },
};
export const viewport: Viewport = { themeColor: "#fbfaf7" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="fixed start-4 top-3 z-50 -translate-y-20 rounded-md bg-olive px-5 py-3 text-white focus:translate-y-0">انتقل إلى المحتوى</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
