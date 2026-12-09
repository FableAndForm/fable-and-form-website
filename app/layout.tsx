import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://fableandform.xyz"),
  title: {
    default: "Fable & Form — Ideas into useful inventions",
    template: "%s | Fable & Form",
  },
  description:
    "Fable & Form is an independent technology and product company building useful software, digital products, and secure systems.",
  keywords: [
    "Fable & Form",
    "technology studio",
    "product development",
    "software engineering",
    "application security",
    "Infrinx",
  ],
  authors: [{ name: "Fable & Form" }],
  creator: "Fable & Form",
  publisher: "Fable & Form",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: "/apple-touch-icon.png",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Fable & Form — Ideas into useful inventions",
    description:
      "Independent software, product development and application security.",
    url: "https://fableandform.xyz",
    siteName: "Fable & Form",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/fable-and-form-social-card.png",
        width: 1200,
        height: 627,
        alt: "Fable & Form",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fable & Form — Ideas into useful inventions",
    description:
      "Independent software, product development and application security.",
    images: ["/fable-and-form-social-card.png"],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Fable & Form",
  url: "https://fableandform.xyz",
  logo: "https://fableandform.xyz/favicon.svg",
  description:
    "Independent technology and product company building software and secure systems.",
  sameAs: [
    "https://www.linkedin.com/company/fableandform/",
    "https://x.com/fableandformhq",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
