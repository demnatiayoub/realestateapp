import { Search, Building, Home, MapPin } from 'lucide-react';
import { PropertyCard, Property } from '@/components/PropertyCard';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';

import { client } from '../../sanity/lib/client';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const query = `*[_type == "property"] | order(_createdAt desc) { 
    _id, title, price, location, bedrooms, bathrooms, size, "imageUrl": images[0].asset->url 
  }`;
  const properties: Property[] = await client.fetch(query);

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-12 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden min-h-[600px] flex items-center">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/30 to-slate-900/80 z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Modern luxury house" 
            className="w-full h-full object-cover absolute inset-0" 
          />
        </div>
        
        <div className="relative z-20 max-w-4xl mx-auto w-full text-center space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-black text-white leading-tight">Find Your Dream Home</h1>
            <p className="text-lg md:text-xl text-slate-200 max-w-2xl mx-auto">Search across thousands of verified listings in your favorite cities.</p>
          </div>
          
          {/* Search Interface */}
          <div className="bg-white dark:bg-slate-900 p-2 rounded-2xl shadow-2xl mx-auto max-w-5xl">
            <div className="flex flex-wrap border-b border-slate-100 dark:border-slate-800 mb-2">
              <button className="px-6 py-3 text-sm font-bold border-b-2 border-primary text-primary">Buy</button>
              <button className="px-6 py-3 text-sm font-bold border-b-2 border-transparent text-slate-500 hover:text-primary transition-colors">Rent</button>
            </div>
            <div className="p-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              <div className="md:col-span-4 space-y-1 text-left">
                <label className="text-xs font-bold uppercase text-slate-400 ml-1">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <Input className="w-full pl-10 pr-4 py-6 bg-slate-100 dark:bg-slate-800 border-none rounded-xl" placeholder="Enter city or ZIP" />
                </div>
              </div>
              
              <div className="md:col-span-3 space-y-1 text-left">
                <label className="text-xs font-bold uppercase text-slate-400 ml-1">Type</label>
                <Select>
                  <SelectTrigger className="w-full py-6 bg-slate-100 dark:bg-slate-800 border-none rounded-xl">
                    <SelectValue placeholder="Property Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="house">House</SelectItem>
                    <SelectItem value="apartment">Apartment</SelectItem>
                    <SelectItem value="villa">Villa</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="md:col-span-2 space-y-1 text-left">
                <label className="text-xs font-bold uppercase text-slate-400 ml-1">Beds</label>
                <Select>
                  <SelectTrigger className="w-full py-6 bg-slate-100 dark:bg-slate-800 border-none rounded-xl">
                    <SelectValue placeholder="Beds" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1+ Beds</SelectItem>
                    <SelectItem value="2">2+ Beds</SelectItem>
                    <SelectItem value="3">3+ Beds</SelectItem>
                    <SelectItem value="4">4+ Beds</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="md:col-span-3">
                <Button className="w-full h-12 rounded-xl font-bold flex items-center justify-center gap-2 text-lg">
                  <Search className="w-5 h-5" /> Search
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Property Categories */}
      <section className="py-16 bg-white dark:bg-slate-900 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {['Apartments', 'Villas', 'Houses', 'Offices', 'Shops', 'Land'].map((cat, i) => (
              <a key={i} href="#" className="group flex flex-col items-center p-6 rounded-2xl border border-border hover:border-primary hover:shadow-xl transition-all duration-300 text-center">
                <Building className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
                <span className="font-bold">{cat}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">Featured Properties</h2>
            <p className="text-slate-500">Handpicked luxury homes for you.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((prop) => (
            <PropertyCard key={prop._id} property={prop} />
          ))}
        </div>
      </section>
      
      {/* Call to Action */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-primary rounded-3xl p-8 lg:p-16 flex flex-col lg:flex-row items-center gap-12 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="flex-1 space-y-6 text-center lg:text-left z-10">
            <h2 className="text-3xl lg:text-5xl font-black text-primary-foreground">Ready to Sell or Rent Your Property?</h2>
            <p className="text-primary-foreground/80 text-lg">Join thousands of property owners who trust EstateHub for the best value and fastest results.</p>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <Button size="lg" className="bg-white text-primary hover:bg-slate-100 font-bold px-8">List Your Property</Button>
              <Button size="lg" variant="outline" className="text-primary px-8 border-2 font-bold">Talk to an Agent</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
