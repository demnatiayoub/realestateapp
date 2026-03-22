'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Building2, Heart, Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { useSession, signOut } from 'next-auth/react';
import { useFavorites } from '@/context/FavoritesContext';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export interface MenuItem {
  title: string;
  link: string;
}

export function Navbar({ items }: { items: MenuItem[] }) {
  const { data: session } = useSession();
  const { favorites } = useFavorites();
  const [isOpen, setIsOpen] = useState(false);

  // Close the menu when a link is clicked
  const closeMenu = () => setIsOpen(false);

  // Combine standard items with 'Favoris' for the mobile view
  const mobileItems = [...items, { title: 'Favoris', link: '/favorites' }];

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-background/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="flex items-center justify-between h-16 md:h-20 w-full relative">
          
          {/* Left Section: Logo */}
          <div className="flex-1 flex justify-start">
            <Link href="/" className="flex items-center gap-2">
              <div className="text-primary">
                <Building2 className="w-8 h-8" />
              </div>
              <h1 className="text-xl font-bold tracking-tight text-primary">Antigravity</h1>
            </Link>
          </div>
          
          {/* Center Section: Navigation Links */}
          <nav className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center gap-10">
            {items.map((item, idx) => (
              <Link 
                key={idx} 
                href={item.link}
                className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-primary transition-colors"
              >
                {item.title}
              </Link>
            ))}
          </nav>
          
          {/* Right Section: Mobile Menu & Auth */}
          <div className="flex-1 flex justify-end items-center gap-3 md:gap-4">
            
            {/* Desktop Favorites Icon */}
            <Link href="/favorites" className="hidden md:flex relative p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors items-center justify-center" aria-label="Favoris">
              <Heart className="w-6 h-6 text-slate-700 dark:text-slate-300" />
              {favorites.length > 0 && (
                <span className="absolute top-0 right-0 translate-x-1/4 -translate-y-1/4 bg-red-500 text-white text-[10px] font-bold w-[18px] h-[18px] flex items-center justify-center rounded-full border-2 border-white dark:border-background">
                  {favorites.length}
                </span>
              )}
            </Link>

            {/* Desktop Auth Buttons */}
            <div className="hidden md:flex items-center gap-4">
              {session ? (
                <Button onClick={() => signOut()} variant="secondary" className="font-bold">
                  Déconnexion
                </Button>
              ) : (
                <>
                  <Link href="/login">
                    <Button variant="ghost" className="font-semibold">Connexion</Button>
                  </Link>
                  <Link href="/signup">
                    <Button className="font-bold border-2 border-primary">Commencer</Button>
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Hamburger Menu */}
            <div className="md:hidden flex items-center">
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors flex items-center justify-center cursor-pointer" aria-label="Menu">
                  <Menu className="w-7 h-7 text-slate-900 dark:text-white" />
                </SheetTrigger>
                
                <SheetContent side="right" className="w-[85vw] sm:w-[400px] flex flex-col gap-6 pt-12 bg-white dark:bg-slate-950 shadow-xl border-l border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="text-primary">
                      <Building2 className="w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-bold tracking-tight text-primary">Antigravity</h2>
                  </div>
                  
                  <nav className="flex flex-col">
                    {mobileItems.map((item, idx) => (
                      <Link 
                        key={idx} 
                        href={item.link}
                        onClick={closeMenu}
                        className="flex items-center justify-between text-lg font-bold text-slate-700 dark:text-slate-200 hover:text-primary transition-colors border-b border-slate-100 dark:border-slate-800 py-4"
                      >
                        {item.title}
                        {item.title === 'Favoris' && favorites.length > 0 && (
                          <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">{favorites.length}</span>
                        )}
                      </Link>
                    ))}
                  </nav>

                  <div className="flex flex-col gap-4 mt-auto pb-8">
                    {session ? (
                      <Button onClick={() => { closeMenu(); signOut(); }} variant="secondary" className="w-full py-6 font-bold text-lg rounded-xl">
                        Déconnexion
                      </Button>
                    ) : (
                      <>
                        <Link href="/login" className="w-full" onClick={closeMenu}>
                          <Button variant="outline" className="w-full py-6 font-bold text-lg rounded-xl">Connexion</Button>
                        </Link>
                        <Link href="/signup" className="w-full" onClick={closeMenu}>
                          <Button className="w-full py-6 font-bold text-lg border-2 border-primary bg-primary text-white rounded-xl shadow-lg">Commencer</Button>
                        </Link>
                      </>
                    )}
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
