import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fable & Form — Ideas into useful inventions",
  description:
    "An independent technology and product studio building useful software, digital experiences and secure systems.",
  metadataBase: new URL("https://fableandform.xyz"),
  openGraph: {
    title: "Fable & Form",
    description: "Ideas into useful inventions.",
    url: "https://fableandform.xyz",
    siteName: "Fable & Form",
    type: "website"
  }
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
