import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/content/site";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import MotionProvider from "@/components/MotionProvider";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "OrbitLake | Data platforms on Microsoft Fabric, Databricks and Power BI",
    template: "%s | OrbitLake",
  },
  description: site.description,
  openGraph: {
    title: "OrbitLake",
    description: site.description,
    url: site.url,
    siteName: "OrbitLake",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OrbitLake",
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#FAFBFD",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-snow text-navy">
        <SmoothScroll />
        <Cursor />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
