import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Navbar, MenuItem } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FavoritesProvider } from "@/context/FavoritesContext";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Antigravity - Expertise Immobilière au Maroc",
  description: "Trouvez la maison de vos rêves avec Antigravity",
};

// Mock menu items; later fetched from Sanity
const defaultMenu: MenuItem[] = [
  { title: "Acheter", link: "/buy" },
  { title: "Louer", link: "/rent" },
  { title: "Agents", link: "/agents" },
  { title: "Blog", link: "/blog" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${inter.variable} antialiased`} >
        <Providers>
          <FavoritesProvider>
            <Navbar items={defaultMenu} />
            <main className="min-h-screen">
              {children}
            </main>
            <Footer />
          </FavoritesProvider>
        </Providers>
      </body>
    </html>
  );
}
