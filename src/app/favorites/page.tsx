'use client';

import { useEffect, useState } from 'react';
import { useFavorites } from '@/context/FavoritesContext';
import { getFavorites } from '@/app/actions/getFavorites';
import { PropertyCard, Property } from '@/components/PropertyCard';
import { HeartCrack } from 'lucide-react';

export default function FavoritesPage() {
  const { favorites } = useFavorites();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSavedProperties = async () => {
      setLoading(true);
      if (favorites.length > 0) {
        const data = await getFavorites(favorites);
        setProperties(data);
      } else {
        setProperties([]);
      }
      setLoading(false);
    };

    fetchSavedProperties();
  }, [favorites]); // Refetch if favorites change (optional depending on UX preference)

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-black mb-2">Mes Favoris</h1>
          <p className="text-slate-500">
            {favorites.length} {favorites.length === 1 ? 'bien enregistré' : 'biens enregistrés'}
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="bg-slate-200 dark:bg-slate-800 animate-pulse rounded-2xl aspect-[4/3] w-full" />
            ))}
          </div>
        ) : properties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map(prop => (
              <PropertyCard key={prop._id} property={prop} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center bg-white dark:bg-slate-900 rounded-3xl border border-border shadow-sm">
            <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6">
              <HeartCrack className="w-10 h-10 text-slate-400" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Vous n'avez pas encore de favoris.</h3>
            <p className="text-slate-500 max-w-md mx-auto">
              Parcourez nos annonces et cliquez sur le cœur pour enregistrer les propriétés que vous aimez afin de les retrouver facilement ici.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
