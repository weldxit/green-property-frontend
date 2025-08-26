import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "The Green Property: Plots, Flats & Houses for Sale in Odisha",
  description:
    "Find your dream property in Odisha. Explore 1000s of verified listings for residential plots, apartments, and eco-friendly homes in Bhubaneswar, Cuttack & Puri.",
  icons: {
    icon: "/favicon_logoai/favicon.ico",
  },
  metadataBase: new URL("https://thegreenproperty.in"),
  openGraph: {
    title: "The Green Property: Plots, Flats & Houses for Sale in Odisha",
    description:
      "Find your dream property in Odisha. Explore 1000s of verified listings for residential plots, apartments, and eco-friendly homes in Bhubaneswar, Cuttack & Puri.",
    url: "https://thegreenproperty.in",
    siteName: "The Green Property",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "The Green Property",
      },
    ],
    locale: "en-IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Green Property: Plots, Flats & Houses for Sale in Odisha",
    description:
      "Find your dream property in Odisha. Explore 1000s of verified listings for residential plots, apartments, and eco-friendly homes in Bhubaneswar, Cuttack & Puri.",
    images: ["/og.jpg"],
    creator: "@thegreenproperty",
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
  },
  keywords: [
    "plots for sale in odisha",
    "plots for sale in bhubaneswar",
    "land for sale in odisha",
    "residential plots in bhubaneswar",
    "plots for sale in cuttack",
    "plots for sale in puri",
    "BDA approved plots bhubaneswar",
    "gharabari plots for sale in odisha",
    "ORERA approved plots odisha",
    "land for sale in bhubaneswar",
  ],
  authors: [{ name: "The Green Property", url: "https://thegreenproperty.in" }],
  creator: "The Green Property",
  publisher: "The Green Property",

  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  // verification: {
  //   google: "google-site-verification-code",
  //   yandex: "yandex-site-verification-code",
  // },

  manifest: "/favicon_logoai/site.webmanifest",
  category: "Real Estate",
  rating: "General",
  distribution: "Global",
  audience: "Everyone",
  referrer: "no-referrer-when-downgrade",
  bookmarks: ["/", "/about", "/contact", "/properties"],
  alternates: {
    canonical: "https://thegreenproperty.in",

    media: {
      "(prefers-color-scheme: dark)": "https://thegreenproperty.in/dark",
      "(prefers-color-scheme: light)": "https://thegreenproperty.in/light",
    },
  },
};

import Breadcrumb from "@/components/ui/Breadcrumb";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        <Breadcrumb />
        {children}
        <Footer />
      </body>
    </html>
  );
}
