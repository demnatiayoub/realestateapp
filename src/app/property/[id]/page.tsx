import { client } from '../../../../sanity/lib/client';
import { urlFor } from '../../../../sanity/lib/image';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MapPin, Bed, Bath, Square, Phone, Mail, Share, Heart, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ContactForm } from '@/components/ContactForm';

export const revalidate = 60; // Optional: Revalidate every 60 seconds

export default async function PropertyDetailsPage({ params }: { params: { id: string } }) {
  // Await params resolving in Next.js 15+ App Router
  const resolvedParams = await Promise.resolve(params);
  const propertyId = resolvedParams.id;

  const query = `*[_type == "property" && _id == $id][0]{
    _id,
    title,
    price,
    location,
    description,
    bedrooms,
    bathrooms,
    size,
    images,
    agent->{
      name,
      "slug": slug.current,
      email,
      phone,
      photo
    }
  }`;

  const property = await client.fetch(query, { id: propertyId });

  if (!property) {
    notFound();
  }

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-4 text-left">
            <h1 className="text-3xl md:text-5xl font-black">{property.title}</h1>
            <p className="text-slate-500 flex items-center gap-2 text-lg">
              <MapPin className="w-5 h-5 text-primary" /> {property.location}
            </p>
          </div>
          <div className="flex flex-col items-end gap-4">
            <span className="text-4xl font-black text-primary">${property.price?.toLocaleString()}</span>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="font-bold border-2"><Share className="w-4 h-4 mr-2"/> Share</Button>
              <Button variant="outline" size="sm" className="font-bold border-2"><Heart className="w-4 h-4 mr-2"/> Save</Button>
            </div>
          </div>
        </div>

        {/* Image Gallery */}
        {property.images && property.images.length > 0 && (
          <div className="flex flex-col md:grid md:grid-cols-4 gap-4 h-auto md:h-[600px]">
            <div className="md:col-span-2 h-[300px] md:h-full relative rounded-2xl overflow-hidden group">
              <Image 
                src={urlFor(property.images[0]).url()} 
                alt="Main Property Image" 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-700" 
              />
            </div>
            
            <div className="md:col-span-2 grid grid-cols-2 grid-rows-2 gap-2 md:gap-4 h-[300px] md:h-full">
              {property.images.slice(1, 4).map((img: any, idx: number) => (
                <div key={idx} className="relative rounded-xl md:rounded-2xl overflow-hidden group">
                  <Image 
                    src={urlFor(img).url()} 
                    alt={`Gallery Image ${idx + 1}`} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                </div>
              ))}
              {property.images.length > 4 && (
                <div className="relative rounded-xl md:rounded-2xl overflow-hidden bg-slate-200 dark:bg-slate-800 flex items-center justify-center cursor-pointer hover:bg-slate-300 transition-colors shadow-inner">
                  <span className="font-bold text-base md:text-lg">+{property.images.length - 4} Photos</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Specs */}
            <div className="flex flex-wrap items-center gap-8 py-6 border-y border-border">
              <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                <Bed className="w-8 h-8 text-primary" />
                <span className="text-xl font-bold">{property.bedrooms} Beds</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                <Bath className="w-8 h-8 text-primary" />
                <span className="text-xl font-bold">{property.bathrooms} Baths</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                <Square className="w-8 h-8 text-primary" />
                <span className="text-xl font-bold">{property.size || 'N/A'}</span>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-4 max-w-full break-words">
              <h3 className="text-2xl font-bold">About this home</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg whitespace-pre-line break-words">
                {property.description}
              </p>
            </div>

            {/* Location Map Placeholder */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">Location</h3>
              <div className="w-full h-64 bg-slate-200 dark:bg-slate-800 rounded-2xl flex items-center justify-center border border-slate-300 dark:border-slate-700 relative overflow-hidden">
                <MapPin className="w-12 h-12 text-slate-400 absolute z-10" />
                <div className="absolute inset-0 bg-slate-300 dark:bg-slate-700 opacity-30 object-cover blur-[2px]"></div>
                <p className="z-10 mt-16 font-bold text-slate-500">Interactive Map Component</p>
              </div>
            </div>

            {/* Similar Properties Placeholder */}
            <div className="space-y-4 pt-8 border-t border-border">
              <h3 className="text-2xl font-bold">Similar Properties</h3>
              <div className="p-8 bg-slate-100 dark:bg-slate-900 rounded-2xl border border-border border-dashed text-center text-slate-500">
                Similar properties will be loaded here component...
              </div>
            </div>

          </div>

          {/* Sidebar & Mobile Bottom Bar */}
          <div className="space-y-6 lg:mb-0 mb-24">
            {property.agent ? (
              <>
                {/* Mobile Bottom Fixed Bar */}
                <div className="fixed bottom-0 left-0 right-0 p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] z-50 flex lg:hidden gap-3">
                  {property.agent.phone ? (
                    <>
                      <a 
                        href={`https://wa.me/${property.agent.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent("Bonjour, je suis intéressé par l'annonce: " + property.title)}`}
                        target="_blank" rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] active:bg-[#1DA851] text-white font-bold h-14 rounded-xl shadow-lg transition-transform active:scale-95"
                      >
                        <MessageCircle className="w-6 h-6"/> WhatsApp
                      </a>
                      <a 
                        href={`tel:${property.agent.phone.replace(/[^0-9]/g, '')}`}
                        className="flex items-center justify-center bg-white dark:bg-slate-800 border-2 border-primary text-primary h-14 w-14 rounded-xl shadow-sm active:scale-95 transition-transform"
                      >
                        <Phone className="w-6 h-6"/>
                      </a>
                    </>
                  ) : (
                    <Button className="w-full h-14 text-lg font-bold">Contactez l'agence</Button>
                  )}
                </div>

                {/* Desktop Sticky Sidebar */}
                <div className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 sticky top-24 z-10 w-full mb-8 lg:mb-0">
                  <div className="flex items-center gap-4 mb-8">
                    {property.agent.slug ? (
                      <Link href={`/agents/${property.agent.slug}`} className="relative w-16 h-16 rounded-full overflow-hidden shrink-0 border-2 border-primary/20 shadow-sm block hover:scale-105 transition-transform">
                        {property.agent.photo ? (
                          <Image src={urlFor(property.agent.photo).url()} alt={property.agent.name || "Agent"} fill className="object-cover" />
                        ) : (
                          <div className="w-full h-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-xl text-slate-400">{property.agent.name?.[0] || 'A'}</div>
                        )}
                      </Link>
                    ) : property.agent.photo ? (
                      <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0 border-2 border-primary/20 shadow-sm">
                        <Image 
                          src={urlFor(property.agent.photo).url()} 
                          alt={property.agent.name || "Agent"} 
                          fill 
                          className="object-cover" 
                        />
                      </div>
                    ) : (
                      <div className="w-16 h-16 rounded-full shrink-0 border-2 border-slate-200 bg-slate-100 flex items-center justify-center">
                        <span className="text-xl font-bold text-slate-400">{property.agent.name?.[0] || 'A'}</span>
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      {property.agent.slug ? (
                        <Link href={`/agents/${property.agent.slug}`} className="font-bold text-lg truncate hover:text-primary transition-colors block">
                          {property.agent.name}
                        </Link>
                      ) : (
                        <h4 className="font-bold text-lg truncate">{property.agent.name}</h4>
                      )}
                      <span className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-3 py-1 rounded-full mt-1 inline-block">Agent Immobilier</span>
                    </div>
                  </div>
                  
                  <div className="space-y-3 mb-8 hidden lg:block">
                    {property.agent.phone && (
                      <a 
                        href={`https://wa.me/${property.agent.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent("Bonjour, je suis intéressé par l'annonce: " + property.title)}`}
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1DA851] text-white font-bold h-12 rounded-xl shadow-md transition-all hover:-translate-y-1"
                      >
                        <MessageCircle className="w-5 h-5 flex-shrink-0" /> <span className="truncate">Contacter sur WhatsApp</span>
                      </a>
                    )}
                    {property.agent.phone && (
                      <a 
                        href={`tel:${property.agent.phone.replace(/[^0-9]/g, '')}`}
                        className="w-full flex items-center justify-center gap-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 hover:border-primary text-slate-700 dark:text-slate-300 hover:text-primary font-bold h-12 rounded-xl transition-all"
                      >
                        <Phone className="w-5 h-5" /> {property.agent.phone}
                      </a>
                    )}
                  </div>

                  {/* Stateful React Contact Form */}
                  <ContactForm propertyTitle={property.title} />
                </div>
              </>
            ) : (
                <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-border sticky top-24 text-center text-slate-500">
                  Aucun agent assigné à ce bien.
                </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
