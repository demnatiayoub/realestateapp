import { PropertyCard, Property } from '@/components/PropertyCard';

const DUMMY_PROPERTIES: Property[] = [
  { _id: '1', title: 'Horizon Peak Villa', price: 1250000, location: 'Beverly Hills', bedrooms: 4, bathrooms: 3, size: '3,200 sqft', imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80' },
  { _id: '2', title: 'Azure Bay Mansion', price: 4890000, location: 'Malibu', bedrooms: 6, bathrooms: 5, size: '5,450 sqft', imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80' },
];

export default function FavoritesPage() {
  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-black">Your Favorites</h1>
          <p className="text-slate-500">Properties you have saved for later.</p>
        </div>

        {DUMMY_PROPERTIES.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DUMMY_PROPERTIES.map(prop => (
              <PropertyCard key={prop._id} property={prop} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-border">
            <h2 className="text-2xl font-bold mb-2">No favorites yet</h2>
            <p className="text-slate-500">Start exploring and save your favorite properties.</p>
          </div>
        )}
      </div>
    </div>
  );
}
