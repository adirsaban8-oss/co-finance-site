import type { Metadata } from "next";
import { Lato } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

export const metadata: Metadata = {
  title: "CO-Finance | Accounting & Financial Management Services",
  description: "Accounting services for international, multinational and public companies, startups and VCs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={lato.className}>
        <Navbar />
        <main className="mt-[70px] md:mt-[120px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
