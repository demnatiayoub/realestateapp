"use client";
import Link from 'next/link';
import { Building2, Globe, Mail, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Building2 className="w-8 h-8 text-primary" />
              <h2 className="text-xl font-bold text-primary">EstateHub</h2>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">Modern solutions for modern living. We connect property seekers with their perfect future homes across the globe.</p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center text-slate-600 hover:text-primary transition-colors">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center text-slate-600 hover:text-primary transition-colors">
                <Mail className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center text-slate-600 hover:text-primary transition-colors">
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><Link href="/" className="hover:text-primary">Featured Properties</Link></li>
              <li><Link href="/buy" className="hover:text-primary">Buy Properties</Link></li>
              <li><Link href="/rent" className="hover:text-primary">Rent Properties</Link></li>
              <li><Link href="/blog" className="hover:text-primary">Investment Guides</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><Link href="#" className="hover:text-primary">About Us</Link></li>
              <li><Link href="/agents" className="hover:text-primary">Our Agents</Link></li>
              <li><Link href="#" className="hover:text-primary">Careers</Link></li>
              <li><Link href="#" className="hover:text-primary">Press Center</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Newsletter</h4>
            <p className="text-sm text-slate-500 mb-4">Get the latest property news directly to your inbox.</p>
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Email address" className="w-full px-4 py-3 bg-slate-100 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary" />
              <button type="submit" className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-bold text-sm hover:opacity-90 transition-opacity">Subscribe</button>
            </form>
          </div>
        </div>
        <div className="pt-8 border-t border-border text-center text-sm text-slate-400">
          <p>© 2026 EstateHub Real Estate. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
