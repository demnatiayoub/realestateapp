import { Phone, Mail, Globe, MapPin, Building, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PropertyCard, Property } from '@/components/PropertyCard';
import Image from 'next/image';

const DUMMY_AGENT = {
  id: '1',
  name: 'Sarah Johnson',
  agency: 'EstateHub Premier',
  phone: '+1 (555) 123-4567',
  email: 'sarah.j@estatehub.com',
  location: 'Beverly Hills, CA',
  bio: 'With over 15 years of experience in luxury real estate, Sarah has consistently ranked among the top 1% of agents nationwide. She specializes in waterfront properties and modern estates in the greater Los Angeles area.',
  image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
  stats: {
    sales: 142,
    rating: 4.9,
    experience: '15 Years'
  }
};

const DUMMY_LISTINGS: Property[] = [
  { _id: '1', title: 'Horizon Peak Villa', price: 1250000, location: 'Beverly Hills', bedrooms: 4, bathrooms: 3, size: '3,200 sqft', imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80' },
  { _id: '2', title: 'Azure Bay Mansion', price: 4890000, location: 'Malibu', bedrooms: 6, bathrooms: 5, size: '5,450 sqft', imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80' },
];

export default function AgentProfilePage() {
  const agent = DUMMY_AGENT;

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Profile Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 md:p-12 shadow-sm border border-border flex flex-col md:flex-row gap-8 items-start">
          <div className="relative w-40 h-40 md:w-56 md:h-56 rounded-full overflow-hidden shrink-0 border-4 border-primary/20">
            <Image src={agent.image} alt={agent.name} fill className="object-cover" />
          </div>
          
          <div className="flex-1 space-y-6">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-black">{agent.name}</h1>
                <p className="text-primary font-bold text-lg flex items-center gap-2 mt-1">
                  <Building className="w-5 h-5"/> {agent.agency}
                </p>
              </div>
              <div className="flex gap-2">
                <Button className="font-bold border-2 border-primary"><Mail className="w-4 h-4 mr-2"/> Contact</Button>
                <Button variant="outline" className="font-bold border-2"><Phone className="w-4 h-4 mr-2"/> Call</Button>
              </div>
            </div>

            <p className="text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">
              {agent.bio}
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 border-y border-border">
              <div>
                <p className="text-slate-500 text-sm font-semibold uppercase">Location</p>
                <p className="font-bold flex items-center gap-1 mt-1"><MapPin className="w-4 h-4"/> {agent.location}</p>
              </div>
              <div>
                <p className="text-slate-500 text-sm font-semibold uppercase">Experience</p>
                <p className="font-bold mt-1">{agent.stats.experience}</p>
              </div>
              <div>
                <p className="text-slate-500 text-sm font-semibold uppercase">Total Sales</p>
                <p className="font-bold mt-1">{agent.stats.sales} Properties</p>
              </div>
              <div>
                <p className="text-slate-500 text-sm font-semibold uppercase">Rating</p>
                <p className="font-bold flex items-center gap-1 mt-1 text-yellow-500">
                  <Star className="w-4 h-4 fill-current"/> {agent.stats.rating}/5.0
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Active Listings */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Active Listings by {agent.name.split(' ')[0]}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DUMMY_LISTINGS.map(prop => (
              <PropertyCard key={prop._id} property={prop} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
