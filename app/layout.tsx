import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-headings",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://affan.org.ng"),
  title: {
    default: "AFFAN Nigeria | Advancing female athletes through sport",
    template: "%s | AFFAN Nigeria",
  },
  description:
    "The Association of Former Female Athletes of Nigeria (AFFAN) advances female athletes through mentorship, career transition, education, capacity-building and leadership.",
  keywords: [
    "AFFAN Nigeria",
    "female athletes Nigeria",
    "girls in sport Nigeria",
    "sports mentorship Abuja",
  ],
  authors: [{ name: "Association of Former Female Athletes of Nigeria" }],
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "https://affan.org.ng",
    siteName: "AFFAN Nigeria",
    title: "AFFAN Nigeria | Advancing female athletes through sport",
    description:
      "Advancing female athletes through mentorship, career transition, education, capacity-building and leadership.",
  },
  twitter: {
    card: "summary",
    title: "AFFAN Nigeria",
    description:
      "Advancing female athletes through mentorship, career transition, education, capacity-building and leadership.",
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: "/images/affan-logo.jpg",
    apple: "/images/affan-logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationData = {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: "Association of Former Female Athletes of Nigeria",
    alternateName: "AFFAN",
    url: "https://affan.org.ng",
    email: "affannigeria@gmail.com",
    telephone: "+2348033000227",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Gudu district, off Oladipo Diya Road",
      addressLocality: "Abuja",
      addressCountry: "NG",
    },
    sameAs: ["https://www.facebook.com/affannigeria/"],
  };

  return (
    <html lang="en-NG">
      <body
        className={`${inter.variable} ${plusJakartaSans.variable} ${spaceGrotesk.variable} antialiased`}
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationData) }}
        />
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
