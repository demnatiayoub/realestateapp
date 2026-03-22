import { client } from '../../../sanity/lib/client';
import { urlFor } from '../../../sanity/lib/image';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Phone, Mail, MessageCircle, Search, ChevronDown } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function AgentsDirectoryPage({ searchParams }: { searchParams: { query?: string } }) {
  // Gracefully resolve search params structure in Next 15+ 
  const resolvedSearchParams = await Promise.resolve(searchParams);
  const searchQuery = resolvedSearchParams.query || '';

  // Apply GROQ match filtering securely if the user performed a search 
  const queryFilters = `_type == "agent"` + (searchQuery ? ` && name match "*${searchQuery}*"` : ``);
  
  const query = `*[${queryFilters}] | order(name asc) {
    _id,
    name,
    "slug": slug.current,
    "imageUrl": photo.asset->url,
    phone,
    email,
    whatsapp,
    "propertyCount": count(*[_type == "property" && agent._ref == ^._id])
  }`;

  const agents = await client.fetch(query);

  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      
      {/* 2. Hero Section */}
      <div className="relative bg-slate-900 h-64 md:h-80 flex items-center justify-center">
        {/* Placeholder background image overlaid with dark tint */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-30"></div>
        <div className="absolute inset-0 bg-blue-950/60"></div>
        
        <div className="relative z-10 text-center px-4 w-full max-w-4xl flex flex-col items-center mt-12 md:mt-16">
          <h1 className="text-3xl md:text-5xl font-black text-white mb-8">Trouvez votre expert immobilier</h1>
          
          {/* Overlapping HTML Search Form (Server-Safe) */}
          <form action="/agents" method="GET" className="bg-white p-2 rounded-full shadow-2xl flex items-center w-full max-w-2xl transform translate-y-12">
            <Search className="w-6 h-6 text-slate-400 ml-4 hidden sm:block" />
            <input 
              type="text" 
              name="query"
              defaultValue={searchQuery}
              placeholder="Entrez le nom de l'agent..." 
              className="flex-1 bg-transparent border-none focus:ring-0 px-4 py-3 text-slate-700 outline-none w-full text-base"
            />
            <button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-full font-bold transition-all active:scale-95 shadow-md shadow-primary/20">
              Rechercher
            </button>
          </form>
        </div>
      </div>

      {/* Page Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 md:mt-16">
        
        {/* 3. Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900">Répertoire des agents</h2>
            <p className="text-slate-500 font-medium mt-1">
              {agents.length} agent{agents.length !== 1 ? 's' : ''} trouvé{agents.length !== 1 ? 's' : ''}
              {searchQuery && ` pour "${searchQuery}"`}
            </p>
          </div>
          
          {/* Sorting Dropdown Placeholder */}
          <div className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-lg border border-slate-200 shadow-sm cursor-pointer hover:bg-slate-50 transition-colors">
            <span className="text-sm font-bold text-slate-700 tracking-wide">Trier par: A to Z</span>
            <ChevronDown className="w-4 h-4 text-slate-500" />
          </div>
        </div>

        {/* 4. Agents Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          {agents.map((agent: any) => {
            const agentUrl = `/agents/${agent.slug || ''}`;
            
            // Build Whatsapp URL natively
            let whatsappUrl = '#';
            if (agent.whatsapp) {
              const whatsappMessage = encodeURIComponent(`Bonjour ${agent.name}, je vous contacte depuis Antigravity.`);
              whatsappUrl = `https://wa.me/${agent.whatsapp.replace(/[^0-9]/g, '')}?text=${whatsappMessage}`;
            }

            return (
              <div key={agent._id} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col hover:shadow-md transition-shadow">
                
                {/* Top Row: Flex Agent Info */}
                <div className="flex items-start gap-6">
                  
                  {/* Left: Agent's Photo */}
                  <Link href={agentUrl} className="shrink-0 relative w-24 h-24 rounded-lg overflow-hidden border border-slate-100 shadow-sm group">
                    {agent.imageUrl ? (
                      <Image src={agent.imageUrl} alt={agent.name} fill className="object-cover group-hover:scale-105 transition-transform" />
                    ) : (
                      <div className="w-full h-full bg-slate-100 flex items-center justify-center text-3xl font-bold text-slate-400">
                        {agent.name.charAt(0)}
                      </div>
                    )}
                  </Link>

                  {/* Right: Agent's Name & Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-center h-24">
                    <Link href={agentUrl} className="block group">
                      <h3 className="text-xl font-bold text-slate-900 truncate group-hover:text-primary transition-colors">
                        {agent.name}
                      </h3>
                    </Link>
                    
                    <div className="flex items-center gap-1.5 text-slate-500 mt-1">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span className="text-sm font-bold">Maroc</span>
                    </div>

                    <div className="mt-2.5">
                      <span className="inline-block bg-slate-50 border border-slate-100 px-3 py-1 rounded-md text-xs font-bold text-slate-600 shadow-sm">
                        {agent.propertyCount || 0} Annonces
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom Row: 3 Server-Safe Action Pill Buttons */}
                <div className="grid grid-cols-3 gap-3 mt-6 pt-6 border-t border-slate-50">
                  
                  {agent.phone ? (
                    <a 
                      href={`tel:${agent.phone.replace(/[^0-9+]/g, '')}`}
                      className="flex items-center justify-center gap-2 py-2.5 rounded-full text-sm font-bold transition-transform shadow-sm active:scale-95 bg-primary text-primary-foreground hover:bg-primary/95"
                    >
                      <Phone className="w-4 h-4" /> <span className="hidden sm:inline">Appeler</span>
                    </a>
                  ) : (
                    <div className="flex items-center justify-center gap-2 py-2.5 rounded-full text-sm font-bold bg-slate-100 text-slate-400 cursor-not-allowed">
                      <Phone className="w-4 h-4" /> <span className="hidden sm:inline">Appeler</span>
                    </div>
                  )}
                  
                  {agent.email ? (
                    <a 
                      href={`mailto:${agent.email}`}
                      className="flex items-center justify-center gap-2 py-2.5 rounded-full text-sm font-bold transition-transform shadow-sm active:scale-95 bg-primary text-primary-foreground hover:bg-primary/95"
                    >
                      <Mail className="w-4 h-4" /> <span className="hidden sm:inline">Email</span>
                    </a>
                  ) : (
                    <div className="flex items-center justify-center gap-2 py-2.5 rounded-full text-sm font-bold bg-slate-100 text-slate-400 cursor-not-allowed">
                      <Mail className="w-4 h-4" /> <span className="hidden sm:inline">Email</span>
                    </div>
                  )}
                  
                  {agent.whatsapp ? (
                    <a 
                      href={whatsappUrl}
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 py-2.5 rounded-full text-sm font-bold transition-transform shadow-sm active:scale-95 bg-primary text-primary-foreground hover:bg-primary/95"
                    >
                      <MessageCircle className="w-4 h-4" /> <span className="hidden sm:inline">WhatsApp</span>
                    </a>
                  ) : (
                    <div className="flex items-center justify-center gap-2 py-2.5 rounded-full text-sm font-bold bg-slate-100 text-slate-400 cursor-not-allowed">
                      <MessageCircle className="w-4 h-4" /> <span className="hidden sm:inline">WhatsApp</span>
                    </div>
                  )}
                  
                </div>

              </div>
            );
          })}
        </div>
        
        {agents.length === 0 && (
          <div className="bg-white dark:bg-slate-900 p-12 mt-8 text-center rounded-[2rem] shadow-sm border border-slate-100 dark:border-slate-800">
            <p className="text-slate-500 text-lg">Aucun agent ne correspond à votre recherche.</p>
          </div>
        )}
        
      </div>
    </div>
  );
}
