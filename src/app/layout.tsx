import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Navbar, MenuItem } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EstateHub - Real Estate Marketplace",
  description: "Find your dream home with EstateHub",
};

// Mock menu items; later fetched from Sanity
const defaultMenu: MenuItem[] = [
  { title: "Buy", link: "/buy" },
  { title: "Rent", link: "/rent" },
  { title: "Agents", link: "/agents" },
  { title: "Blog", link: "/blog" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`} >
        <Providers>
          <Navbar items={defaultMenu} />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
