import { PropertyCard, Property } from '@/components/PropertyCard';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Search, MapPin } from 'lucide-react';
import { client } from '../../../sanity/lib/client';

export const dynamic = 'force-dynamic';

export default async function BuyPage() {
  const query = `*[_type == "property" && offerType == "Vente"] | order(_createdAt desc) { 
    _id, title, price, location, bedrooms, bathrooms, "size": surface, "imageUrl": images[0].asset->url 
  }`;
  
  let properties: Property[] = [];
  try {
    properties = await client.fetch(query) || [];
  } catch (error) {
    console.error("Error fetching buy properties:", error);
  }

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-black">Biens à Vendre</h1>
          <p className="text-slate-500">Trouvez la maison de vos rêves parmi nos annonces exclusives.</p>
        </div>
        
        {/* Filters */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-border grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <Input className="w-full pl-10 pr-4 py-6 bg-slate-50 dark:bg-slate-800" placeholder="Rechercher une ville" />
          </div>
          <Select>
            <SelectTrigger className="py-6 bg-slate-50 dark:bg-slate-800">
              <SelectValue placeholder="Type de bien" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="maison">Maison</SelectItem>
              <SelectItem value="appartement">Appartement</SelectItem>
              <SelectItem value="villa">Villa</SelectItem>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger className="py-6 bg-slate-50 dark:bg-slate-800">
              <SelectValue placeholder="Prix" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="200-500">$200k - $500k</SelectItem>
              <SelectItem value="500-1m">$500k - $1M</SelectItem>
              <SelectItem value="1m+">$1M+</SelectItem>
            </SelectContent>
          </Select>
          <Button className="h-12 w-full font-bold">
            <Search className="w-4 h-4 mr-2" /> Rechercher
          </Button>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties?.map(prop => (
            <PropertyCard key={prop._id} property={prop} />
          ))}
          {(!properties || properties.length === 0) && (
            <div className="col-span-full py-12 text-center text-slate-500">
              Aucun bien trouvé correspondant à vos critères.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
