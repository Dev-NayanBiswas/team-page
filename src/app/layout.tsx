import type { Metadata } from "next";
import { Anton, Barlow_Condensed, Inter, Kaushan_Script } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const anton = Anton({ variable: "--font-anton", weight: "400", subsets: ["latin"] });
const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  weight: ["600", "700", "800"],
  style: ["normal", "italic"],
  subsets: ["latin"],
});
const script = Kaushan_Script({ variable: "--font-script", weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Our Team",
  description: "Meet the Developer, Design, Marketing and Sales teams.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${anton.variable} ${barlow.variable} ${script.variable} antialiased`}
    >
      <body className="min-h-dvh bg-[#f3f2ee] font-sans text-neutral-900">{children}</body>
    </html>
  );
}
