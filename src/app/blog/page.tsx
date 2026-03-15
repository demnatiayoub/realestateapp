import Image from 'next/image';
import Link from 'next/link';
import { Clock, ChevronRight } from 'lucide-react';

const DUMMY_POSTS = [
  {
    id: '1',
    title: 'Top 10 Interior Design Trends for 2026',
    excerpt: 'Discover the latest styles shaping modern homes, from biophilic design to smart home integration.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80',
    date: 'March 10, 2026',
    category: 'Design'
  },
  {
    id: '2',
    title: 'First-Time Homebuyer Guide',
    excerpt: 'Everything you need to know before making your first major real estate investment.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80',
    date: 'March 8, 2026',
    category: 'Buying'
  },
  {
    id: '3',
    title: 'Maximizing ROI on Rental Properties',
    excerpt: 'Expert tips on increasing the value and yield of your rental investment portfolio.',
    image: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=800&q=80',
    date: 'March 5, 2026',
    category: 'Investing'
  }
];

export default function BlogPage() {
  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-black">Real Estate Insights</h1>
          <p className="text-lg text-slate-500">Read the latest news, market trends, and expert advice from our industry leaders.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DUMMY_POSTS.map(post => (
            <article key={post.id} className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-shadow group cursor-pointer flex flex-col">
              <div className="relative aspect-video overflow-hidden">
                <Image src={post.image} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {post.category}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-sm text-slate-400 mb-3">
                  <Clock className="w-4 h-4" /> {post.date}
                </div>
                <h2 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{post.title}</h2>
                <p className="text-slate-500 mb-6 flex-1">{post.excerpt}</p>
                <div className="flex items-center text-primary font-bold text-sm">
                  Read Article <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </div>
  );
}
