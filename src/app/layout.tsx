import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { siteUrl } from "./site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Aviprit Shah | Software Developer";
const description = "Explore Aviprit Shah’s full-stack projects, backend engineering experience, open-source contributions, and competitive programming profiles.";

export const metadata: Metadata = {
  title,
  description,
  ...(siteUrl && {
    metadataBase: new URL(siteUrl),
    alternates: { canonical: "/" },
  }),
  openGraph: {
    title, description, type: "profile",
    ...(siteUrl && { url: siteUrl, images: [{ url: "/github_pic.png", alt: "Aviprit Shah" }] }),
  },
  twitter: { card: "summary", title, description },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
