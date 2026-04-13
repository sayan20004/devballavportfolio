import "./globals.css";
import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import Header from "@/components/header";
import BackToTop from "@/components/back-to-top";
import GridBackground from "@/components/grid-background";

const montserrat = Montserrat({ subsets: ["latin"] });
export const metadata: Metadata = {
  title: "Devballav Mondal | Full Stack Web Developer",
  metadataBase: new URL("https://devballavmondal.com"),
  alternates: {
    canonical: "/",
  },
  authors: [{ name: "Devballav Mondal" }],
  description:
    "Portfolio of Devballav Mondal, a Full Stack Web Developer focused on Laravel, WordPress, PHP, and CMS development.",
  icons: {
    icon: "/favicon.jpg",
  },
  openGraph: {
    title: "Devballav Mondal | Full Stack Web Developer",
    description:
      "Portfolio of Devballav Mondal, a Full Stack Web Developer focused on Laravel, WordPress, PHP, and CMS development.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={montserrat.className}>
        <Header />
        <GridBackground />
        <main className="container overflow-x-hidden lg:px-28">{children}</main>
        <BackToTop />
      </body>
    </html>
  );
}
