import { PropertyCard, Property } from '@/components/PropertyCard';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Search, MapPin } from 'lucide-react';

const DUMMY_PROPERTIES: Property[] = [
  { _id: '6', title: 'Luxury Studio Apartment', price: 2500, location: 'New York City', bedrooms: 1, bathrooms: 1, size: '800 sqft', imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1e5250ce4a?w=800&q=80', isNew: true },
  { _id: '7', title: 'Seaside Condo', price: 4200, location: 'Miami', bedrooms: 2, bathrooms: 2, size: '1,200 sqft', imageUrl: 'https://images.unsplash.com/photo-1515263487990-61b07816b324?w=800&q=80' },
  { _id: '8', title: 'Modern Loft', price: 3100, location: 'Chicago', bedrooms: 1, bathrooms: 1, size: '1,050 sqft', imageUrl: 'https://images.unsplash.com/photo-1542314831-c6a4d14d8c85?w=800&q=80' },
];

export default function RentPage() {
  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-black">Properties for Rent</h1>
          <p className="text-slate-500">Discover premium rental homes tailored to your lifestyle.</p>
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
              <SelectItem value="condo">Condo</SelectItem>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger className="py-6 bg-slate-50 dark:bg-slate-800">
              <SelectValue placeholder="Price Per Month" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1000-2000">$1,000 - $2,000</SelectItem>
              <SelectItem value="2000-4000">$2,000 - $4,000</SelectItem>
              <SelectItem value="4000+">$4,000+</SelectItem>
            </SelectContent>
          </Select>
          <Button className="h-12 w-full font-bold">
            <Search className="w-4 h-4 mr-2" /> Search
          </Button>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DUMMY_PROPERTIES.map(prop => (
            <PropertyCard key={prop._id} property={prop} />
          ))}
        </div>
      </div>
    </div>
  );
}
