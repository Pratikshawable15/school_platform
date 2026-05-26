import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import config from "@/data/config.json";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: `${config.school.name} | ${config.school.tagline}`,
  description: config.homepage.hero.subheadline,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 text-gray-800`}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}