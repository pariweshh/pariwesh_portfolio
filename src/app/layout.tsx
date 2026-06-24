import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import { PageTransitionOverlay } from "@/components/PageTransition";

const trobika = localFont({
  src: "../../public/fonts/Trobika-Regular.woff",
  variable: "--font-trobika",
  display: "swap",
});

const tempting = localFont({
  src: "../../public/fonts/Tempting - PERSONAL USE ONLY.otf",
  variable: "--font-tempting",
  display: "swap",
});

const aeonik = localFont({
  src: [
    {
      path: "../../public/fonts/AeonikTRIAL-Light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/AeonikTRIAL-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/AeonikTRIAL-Bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-aeonik",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pariwesh Tamrakar — Portfolio",
  description: "Full Stack AI Developer portfolio",
  openGraph: {
    title: "Pariwesh Tamrakar — Portfolio",
    description: "Full Stack AI Developer portfolio",
    url: "https://ptamrakar.dev",
    siteName: "Pariwesh Tamrakar",
    images: [
      {
        url: "https://www.nithinmwarrier.com/About_awwwards.png",
        width: 1200,
        height: 630,
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pariwesh Tamrakar — Portfolio",
    description: "Full Stack AI Developer portfolio",
    images: ["https://www.nithinmwarrier.com/About_awwwards.png"],
  },
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${trobika.variable} ${tempting.variable} ${aeonik.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col overscroll-none overflow-x-clip">
        <LenisProvider>
          {children}
          <PageTransitionOverlay />
        </LenisProvider>
      </body>
    </html>
  );
}
