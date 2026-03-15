import { createClient } from 'next-sanity';

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'ilhq7brc', // fallback to your found project ID
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-03-11', // use today's date or your preferred API version
  useCdn: false, // set to false if you want to bypass the edge cache and ensure fresh data
});
