import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://fireheart-films.openai.site"),
  title: {
    default: "Fireheart Films | Kingston Ontario Film Production",
    template: "%s | Fireheart Films",
  },
  description:
    "Fireheart Films is an independent Kingston, Ontario production company creating documentaries, narrative films, music videos, commercial video, cinematography, and post-production.",
  keywords: [
    "Fireheart Films",
    "Kingston Ontario filmmakers",
    "Kingston video production",
    "Ontario film production company",
    "documentary filmmakers",
    "Indigenous filmmaking",
    "cinematography",
    "music video production",
    "commercial video production",
    "film editing",
    "post-production",
  ],
  openGraph: {
    title: "Fireheart Films",
    description: "Stories forged through fire. Documentary. Narrative. Commercial. Music.",
    type: "website",
    locale: "en_CA",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Fireheart Films" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fireheart Films",
    description: "Stories forged through fire.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
