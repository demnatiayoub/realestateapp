import { PropertyCard, Property } from '@/components/PropertyCard';
import { client } from '../../../sanity/lib/client';

export const dynamic = 'force-dynamic';

export default async function PropertiesPage({ searchParams }: { searchParams: { offer?: string, city?: string, type?: string, price?: string } }) {
  // Extract and resolve searchParams properly for Next.js app router flexibility
  const resolvedParams = await Promise.resolve(searchParams);
  const { offer, city, type, price } = resolvedParams;

  // Build a dynamic GROQ filter based on which parameters are present
  let filter = `_type == "property"`;
  if (offer) filter += ` && offerType == "${offer}"`;
  if (city) filter += ` && city match "*${city}*"`;
  if (type) filter += ` && propertyType == "${type}"`;
  
  // Custom price range logic matching the HomeClient dropdowns
  if (price === '< 500k') {
    filter += ` && price < 500000`;
  } else if (price === '500k-1M') {
    filter += ` && price >= 500000 && price <= 1000000`;
  } else if (price === '1M+') {
    filter += ` && price > 1000000`;
  } else if (price === '< 5000') {
    filter += ` && price < 5000`;
  } else if (price === '5000-10000') {
    filter += ` && price >= 5000 && price <= 10000`;
  } else if (price === '10000+') {
    filter += ` && price > 10000`;
  }
  
  const query = `*[${filter}] | order(_createdAt desc) { 
    _id, title, price, location, bedrooms, bathrooms, "size": surface, "imageUrl": images[0].asset->url 
  }`;
  
  let properties: Property[] = [];
  try {
    properties = await client.fetch(query) || [];
  } catch (error) {
    console.error("Error fetching filtered properties:", error);
  }

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="pt-8 mb-12">
          <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">Résultats de recherche</h1>
          <p className="text-slate-500 text-lg md:text-xl">
            {properties.length} {properties.length === 1 ? 'Bien' : 'Biens'} trouvé{properties.length !== 1 && 's'} 
            {city ? ` à ${city}` : ''} {type ? ` correspondants au type ${type}` : ''} {offer ? ` en ${offer}` : ''}
          </p>
        </div>
        
        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {properties?.map(prop => (
            <PropertyCard key={prop._id} property={prop} />
          ))}
        </div>
        
        {/* Empty State */}
        {(!properties || properties.length === 0) && (
          <div className="py-24 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm mt-8">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Aucun bien ne correspond à vos critères</h3>
            <p className="text-lg text-slate-500">Essayez d'ajuster vos filtres, de sélectionner une autre ville ou d'élargir votre budget.</p>
          </div>
        )}
      </div>
    </div>
  );
}
