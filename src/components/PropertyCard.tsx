import Image from 'next/image';
import Link from 'next/link';
import { Heart, MapPin, Bed, Bath, Square } from 'lucide-react';
import { Button } from './ui/button';

export interface Property {
  _id: string;
  title: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  size: string;
  imageUrl: string;
  isNew?: boolean;
}

export function PropertyCard({ property }: { property: Property }) {
  return (
    <Link href={`/property/${property._id}`} className="block group">
      <div className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm group-hover:shadow-2xl transition-all duration-300 border border-slate-100 dark:border-slate-800">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image 
          src={property.imageUrl} 
          alt={property.title} 
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
        />
        {property.isNew ? (
          <div className="absolute top-4 left-4 bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full">
            NEW LISTING
          </div>
        ) : (
          <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
            FOR SALE
          </div>
        )}
        <Button variant="secondary" size="icon" className="absolute top-4 right-4 bg-white/50 backdrop-blur-md rounded-full hover:bg-white/70 transition-colors">
          <Heart className="w-5 h-5 text-slate-700" />
        </Button>
      </div>
      
      <div className="p-6 space-y-4">
        <div className="flex justify-between items-start">
          <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{property.title}</h3>
          <span className="text-xl font-black text-primary">${property.price.toLocaleString()}</span>
        </div>
        
        <p className="text-slate-500 flex items-center gap-1 text-sm">
          <MapPin className="w-4 h-4" /> {property.location}
        </p>
        
        <div className="flex items-center gap-6 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
            <Bed className="w-4 h-4" />
            <span className="text-sm font-semibold">{property.bedrooms} Beds</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
            <Bath className="w-4 h-4" />
            <span className="text-sm font-semibold">{property.bathrooms} Baths</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
            <Square className="w-4 h-4" />
            <span className="text-sm font-semibold">{property.size}</span>
          </div>
        </div>
      </div>
      </div>
    </Link>
  );
}
