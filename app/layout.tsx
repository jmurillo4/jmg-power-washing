import type { Metadata } from "next";
import { Inter, Big_Shoulders } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const bigShoulders = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
});

export const metadata: Metadata = {
  // TODO: update once a custom domain is connected in Vercel
  metadataBase: new URL("https://jmg-power-washing.vercel.app"),
  title: "JMG Power Washing Services | Veteran-Owned Pressure Washing",
  description:
    "JMG Power Washing Services delivers professional pressure washing for driveways, patios, siding, decks, and more. Veteran owned and operated. Free estimates.",
  openGraph: {
    title: "JMG Power Washing Services",
    description:
      "Veteran-owned, professional pressure washing. Free estimates, guaranteed results.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${bigShoulders.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
