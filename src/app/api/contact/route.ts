import { NextResponse } from 'next/server';
import { createClient } from 'next-sanity';

// We must strictly pass the token to allow write mutations
const writeClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  useCdn: false, // Disabling CDN ensures data handles correctly in mutations
  token: process.env.SANITY_API_WRITE_TOKEN,
  apiVersion: '2023-05-03',
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, message, propertyTitle } = body;

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { message: 'Missing required configuration fields (name, email, message).' },
        { status: 400 }
      );
    }

    // Build the Sanity document
    const doc = {
      _type: 'contact',
      name,
      email,
      phone,
      message,
      propertyTitle,
    };

    // Use writeClient to perform the create mutation directly to the dataset
    const response = await writeClient.create(doc);
    
    return NextResponse.json(
      { message: 'Message sent successfully', docId: response._id },
      { status: 200 }
    );
  } catch (error) {
    console.error('API /contact error - Sanity Mutation Failed:', error);
    return NextResponse.json(
      { message: 'Internal server error resolving contact message.' },
      { status: 500 }
    );
  }
}
