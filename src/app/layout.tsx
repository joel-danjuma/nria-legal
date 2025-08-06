import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nria Legal Service - Professional Legal Services in Nigeria",
  description: "Expert legal services in Nigeria for businesses and individuals. Business registration, intellectual property, legal counseling, and more. Free consultation available.",
  keywords: [
    "legal services Nigeria",
    "business registration Nigeria",
    "CAC registration",
    "intellectual property Nigeria",
    "legal counseling Nigeria",
    "trademark registration",
    "legal templates",
    "Nigerian business law"
  ],
  authors: [{ name: "Nria Legal Service" }],
  creator: "Nria Legal Service",
  publisher: "Nria Legal Service",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://nrialegal.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Nria Legal Service - Professional Legal Services in Nigeria",
    description: "Expert legal services in Nigeria for businesses and individuals. Business registration, intellectual property, legal counseling, and more.",
    url: "https://nrialegal.com",
    siteName: "Nria Legal Service",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nria Legal Service - Professional Legal Services in Nigeria",
    description: "Expert legal services in Nigeria for businesses and individuals.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body
        className={`${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
