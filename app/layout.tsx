import Providers from "./providers";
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
  metadataBase: new URL("https://www.sage3d.si"),

  title: {
    default: "SAGE | Premium 3D Printing & Design in Slovenia",
    template: "%s | SAGE",
  },

  description:
    "Discover thoughtfully designed 3D printed products, modern home accessories and custom 3D printing services by SAGE in Slovenia.",

  keywords: [
    "SAGE 3D Printing",
    "3D printing Slovenia",
    "3D printing services Slovenia",
    "custom 3D printing",
    "3D printed home accessories",
    "3D printed products",
    "3D design Slovenia",
    "3D printing Ljubljana",
  ],

  openGraph: {
    title: "SAGE | Premium 3D Printing & Design",
    description:
      "Discover modern 3D printed products and custom designs made with precision in Slovenia.",
    siteName: "SAGE 3D Printing & Design",
    type: "website",
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title: "SAGE | Premium 3D Printing & Design",
    description:
      "Modern 3D printed products and custom 3D printing services in Slovenia.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col"> <Providers>{children}</Providers></body>
    </html>
  );
}
