import { PropertyCard, Property } from '@/components/PropertyCard';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Search, MapPin } from 'lucide-react';

import { client } from '../../../sanity/lib/client';

export const dynamic = 'force-dynamic';

export default async function BuyPage() {
  const query = `*[_type == "property"] | order(_createdAt desc) { 
    _id, title, price, location, bedrooms, bathrooms, size, "imageUrl": images[0].asset->url 
  }`;
  const properties: Property[] = await client.fetch(query);

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-black">Properties for Sale</h1>
          <p className="text-slate-500">Find your dream home among our exclusive listings.</p>
        </div>
        
        {/* Filters */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-border grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <Input className="w-full pl-10 pr-4 py-6 bg-slate-50 dark:bg-slate-800" placeholder="Search location" />
          </div>
          <Select>
            <SelectTrigger className="py-6 bg-slate-50 dark:bg-slate-800">
              <SelectValue placeholder="Property Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="house">House</SelectItem>
              <SelectItem value="apartment">Apartment</SelectItem>
              <SelectItem value="villa">Villa</SelectItem>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger className="py-6 bg-slate-50 dark:bg-slate-800">
              <SelectValue placeholder="Price Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="200-500">$200k - $500k</SelectItem>
              <SelectItem value="500-1m">$500k - $1M</SelectItem>
              <SelectItem value="1m+">$1M+</SelectItem>
            </SelectContent>
          </Select>
          <Button className="h-12 w-full font-bold">
            <Search className="w-4 h-4 mr-2" /> Search
          </Button>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map(prop => (
            <PropertyCard key={prop._id} property={prop} />
          ))}
        </div>
      </div>
    </div>
  );
}
