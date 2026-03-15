'use client';

import Link from 'next/link';
import { Building2 } from 'lucide-react';
import { Button } from './ui/button';
import { useSession, signOut } from 'next-auth/react';

export interface MenuItem {
  title: string;
  link: string;
}

export function Navbar({ items }: { items: MenuItem[] }) {
  const { data: session } = useSession();

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="text-primary">
              <Building2 className="w-8 h-8" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-primary">EstateHub</h1>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8">
            {items.map((item, idx) => (
              <Link 
                key={idx} 
                href={item.link}
                className="text-sm font-semibold hover:text-primary transition-colors"
              >
                {item.title}
              </Link>
            ))}
          </nav>
          
          <div className="flex items-center gap-4">
            {session ? (
              <>
                <Link href="/favorites" className="text-sm font-semibold px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors rounded-lg hidden sm:block">
                  Favorites
                </Link>
                <Button onClick={() => signOut()} variant="secondary" className="font-bold">
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Link href="/login" className="hidden sm:block">
                  <Button variant="ghost" className="w-full font-semibold">Log In</Button>
                </Link>
                <Link href="/signup">
                  <Button className="font-bold border-2 border-primary">Get Started</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
