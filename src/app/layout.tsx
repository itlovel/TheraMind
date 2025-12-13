import type { Metadata } from "next";
import "./globals.css";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ruangpulih.vercel.app"),

  title: "RuangPulih - Balance Your Mind, Track Your Mood",
  description:
    "Interactive web for mood tracking, emotional regulation mini games, journaling, and mental health education.",

  icons: {
    icon: "/favicon.png",   
    shortcut: "/favicon.png",
  },

  openGraph: {
    title: "RuangPulih - Balance Your Mind, Track Your Mood",
    description:
      "Interactive web for mood tracking, emotional regulation mini games, journaling, and mental health education.",
    url: "https://ruangpulih.vercel.app",
    siteName: "RuangPulih",
    images: [
      {
        url: "/images/meta/og-ruangpulih.png",
        width: 1200,
        height: 630,
        alt: "Tampilan RuangPulih - Balance Your Mind, Track Your Mood",
      },
    ],
    locale: "id_ID",
    type: "website",
  },

  // Twitter card (opsional)
  twitter: {
    card: "summary_large_image",
    title: "RuangPulih - Balance Your Mind, Track Your Mood",
    description:
      "Interactive web for mood tracking, emotional regulation mini games, journaling, and mental health education.",
    images: ["/images/meta/og-ruangpulih.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={poppins.className}>{children}</body>
    </html>
  );
}
