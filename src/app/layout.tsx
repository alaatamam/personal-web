import type { Metadata } from "next";
import { Fraunces, Work_Sans, JetBrains_Mono, Amiri } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic"],
  weight: ["400", "700"],
});

const title = "Ala'a Tamam";
const description =
  "Sr. Manager of Data Science & Analytics at United Way of Massachusetts Bay — data pipelines, dashboards, and ML across the UN, U.S. government, nonprofits, and biotech research.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: "profile",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${fraunces.variable} ${workSans.variable} ${jetbrainsMono.variable} ${amiri.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}