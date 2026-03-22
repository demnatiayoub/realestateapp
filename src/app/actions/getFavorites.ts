'use server';

import { client } from '../../../sanity/lib/client';

export async function getFavorites(ids: string[]) {
  if (!ids || ids.length === 0) return [];
  
  const query = `*[_type == "property" && _id in $ids] | order(_createdAt desc) {
    _id, title, price, location, bedrooms, bathrooms, "size": surface, "imageUrl": images[0].asset->url
  }`;
  
  try {
    const properties = await client.fetch(query, { ids });
    return properties;
  } catch (error) {
    console.error("Error fetching favorites:", error);
    return [];
  }
}
