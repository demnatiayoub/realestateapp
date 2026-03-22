import { client } from "../../sanity/lib/client";
import HomeClient from '@/components/HomeClient';
import { Property } from '@/components/PropertyCard';

export const revalidate = 60;

export default async function HomePage() {
  const query = `*[_type == "property"] | order(_createdAt desc)[0...6] { 
    _id, title, price, location, bedrooms, bathrooms, "imageUrl": images[0].asset->url 
  }`;

  const properties: Property[] = await client.fetch(query);

  return (
    <main>
      <HomeClient properties={properties} />
    </main>
  );
}
