'use client';

import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useFavorites } from '@/context/FavoritesContext';

export function FavoriteButton({ propertyId }: { propertyId: string }) {
  const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites();
  const favorite = isFavorite(propertyId);

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault(); // Stop click from bubbling up to the Link tag on the card
    if (favorite) {
      removeFromFavorites(propertyId);
    } else {
      addToFavorites(propertyId);
    }
  };

  return (
    <Button 
      variant="secondary" 
      size="icon" 
      onClick={toggleFavorite}
      className="absolute top-4 right-4 bg-white/50 backdrop-blur-md rounded-full hover:bg-white/70 transition-colors z-10"
    >
      <Heart className={`w-5 h-5 transition-colors ${favorite ? 'fill-red-500 text-red-500' : 'text-slate-700'}`} />
    </Button>
  );
}
