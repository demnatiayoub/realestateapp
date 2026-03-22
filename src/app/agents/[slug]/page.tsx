import { client } from '../../../../sanity/lib/client';
import Image from 'next/image';
import { PropertyCard, Property } from '@/components/PropertyCard';
import { ContactForm } from '@/components/ContactForm';
import { BadgeCheck, Phone, MessageCircle } from 'lucide-react';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

export default async function AgentProfile({ params }: { params: { slug: string } }) {
  const resolvedParams = await Promise.resolve(params);

  const query = `*[_type == "agent" && slug.current == $slug][0] {
    _id,
    name,
    "imageUrl": photo.asset->url,
    phone,
    whatsapp,
    email,
    agency,
    description,
    activeListings,
    salesCompleted,
    experienceYears,
    "properties": *[_type == "property" && agent._ref == ^._id] | order(_createdAt desc) {
      _id, title, price, location, bedrooms, bathrooms, "size": surface, "imageUrl": images[0].asset->url
    }
  }`;

  const agent = await client.fetch(query, { slug: resolvedParams.slug });

  if (!agent) {
    notFound();
  }

  const whatsappMessage = encodeURIComponent(`Bonjour ${agent.name}, je vous contacte depuis votre profil Antigravity.`);
  const whatsappUrl = agent.whatsapp ? `https://wa.me/${agent.whatsapp.replace(/[^0-9]/g, '')}?text=${whatsappMessage}` : '#';

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen pb-24">
      
      {/* 1. Modern Centered Hero Section */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 pt-16 pb-12 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          
          <div className="w-32 h-32 md:w-40 md:h-40 relative rounded-full overflow-hidden border-2 border-slate-100 dark:border-slate-800 shadow-sm mb-6 flex-shrink-0">
            {agent.imageUrl ? (
              <Image src={agent.imageUrl} alt={agent.name} fill className="object-cover" />
            ) : (
              <div className="w-full h-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-5xl font-bold text-slate-400">
                {agent.name.charAt(0)}
              </div>
            )}
          </div>
          
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">{agent.name}</h1>
          
          <div className="flex flex-col sm:flex-row items-center gap-3 mb-10">
            <div className="flex items-center gap-1.5 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 px-3 py-1 rounded-full text-sm font-bold border border-emerald-200 dark:border-emerald-800/50">
              <BadgeCheck className="w-4 h-4" /> Agent Vérifié
            </div>
            {agent.agency && (
              <span className="text-slate-500 font-medium text-lg">{agent.agency}</span>
            )}
          </div>
          
          {/* Stats Row */}
          <div className="flex bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 md:px-10 md:py-6 shadow-sm border border-slate-100 dark:border-slate-800 gap-8 md:gap-16">
            <div className="flex flex-col items-center text-center">
              <span className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">{agent.activeListings || agent.properties?.length || 0}</span>
              <span className="text-xs md:text-sm text-slate-500 font-bold uppercase tracking-wider mt-1">Annonces</span>
            </div>
            <div className="w-px bg-slate-200 dark:bg-slate-700"></div>
            <div className="flex flex-col items-center text-center">
              <span className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">{agent.salesCompleted || 0}</span>
              <span className="text-xs md:text-sm text-slate-500 font-bold uppercase tracking-wider mt-1">Ventes</span>
            </div>
            <div className="w-px bg-slate-200 dark:bg-slate-700"></div>
            <div className="flex flex-col items-center text-center">
              <span className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">{agent.experienceYears || 0} ans</span>
              <span className="text-xs md:text-sm text-slate-500 font-bold uppercase tracking-wider mt-1">Expérience</span>
            </div>
          </div>
          
        </div>
      </div>

      {/* 2. Clean Two-Column Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          
          {/* Main Column (Left ~ 70%) */}
          <div className="lg:col-span-8 space-y-8">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Mes Annonces</h2>
              <span className="text-slate-500 font-bold bg-white dark:bg-slate-900 px-4 py-1.5 rounded-full border border-slate-100 dark:border-slate-800 shadow-sm text-sm">
                {agent.properties?.length || 0} Biens
              </span>
            </div>
            
            {agent.properties && agent.properties.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {agent.properties.map((prop: Property) => (
                  <PropertyCard key={prop._id} property={prop} />
                ))}
              </div>
            ) : (
              <div className="bg-white dark:bg-slate-900 p-12 text-center rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
                <p className="text-slate-500 text-lg">Cet agent n'a aucune annonce active pour le moment.</p>
              </div>
            )}
          </div>

          {/* Sticky Sidebar (Right ~ 30%) */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              
              {/* Box 1: About & Contact Buttons */}
              <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 space-y-6">
                
                <div>
                  <h3 className="text-lg font-bold mb-3 text-slate-900 dark:text-white">À propos</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed whitespace-pre-wrap">
                    {agent.description || "Aucune description fournie par l'agent. N'hésitez pas à appeler pour en savoir plus."}
                  </p>
                </div>
                
                <div className="space-y-3 pt-6 border-t border-slate-100 dark:border-slate-800">
                  {agent.whatsapp && (
                    <a 
                      href={whatsappUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full bg-primary hover:bg-primary/90 text-primary-foreground py-3.5 rounded-xl font-bold transition-colors shadow-sm active:scale-95"
                    >
                      <MessageCircle className="w-5 h-5" /> WhatsApp
                    </a>
                  )}
                  
                  {agent.phone && (
                    <a 
                      href={`tel:${agent.phone.replace(/[^0-9+]/g, '')}`} 
                      className="flex items-center justify-center gap-2 w-full bg-transparent border-2 border-primary text-primary hover:bg-primary/5 py-3.5 rounded-xl font-bold transition-colors active:scale-95"
                    >
                      <Phone className="w-5 h-5" /> Appeler
                    </a>
                  )}
                </div>
              </div>

              {/* Box 2: Minimalist Contact Form */}
              <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
                <ContactForm propertyTitle={`Contact Direct: ${agent.name}`} />
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
