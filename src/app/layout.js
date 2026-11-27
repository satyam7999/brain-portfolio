import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import TransitionProvider from "./components/transitionProvider";
import CrystalBackground from "../components/CrystalBackground";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
});

export const metadata = {
  title: {
    default: "Satyam Saxena — Web Developer & UI Engineer",
    template: "%s | Satyam Saxena",
  },
  description:
    "Portfolio of Satyam Saxena, a Web Developer specializing in Next.js, React, and modern digital experiences.",
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "Satyam Saxena — Web Developer & UI Engineer",
    description:
      "Portfolio of Satyam Saxena, a Web Developer specializing in Next.js, React, and modern digital experiences.",
    type: "website",
    locale: "en_US",
    siteName: "Satyam Saxena",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${inter.variable} dark`}>
      <body className="bg-[#09090B] text-[#FAFAFA] font-sans antialiased selection:bg-[#6366F1]/30 selection:text-white">
        <CrystalBackground />
        <div className="relative z-10">
          <TransitionProvider>{children}</TransitionProvider>
        </div>
      </body>
    </html>
  );
}
