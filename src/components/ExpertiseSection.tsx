import React from 'react';
import { Home, CheckCircle, Users } from 'lucide-react';
import Image from 'next/image';

export function ExpertiseSection() {
  return (
    <section className="py-24 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image Grid */}
          <div className="flex flex-col lg:grid lg:grid-cols-2 gap-4 h-auto md:h-[500px] lg:h-[600px] w-full">
            <div className="w-full relative h-[300px] md:h-full lg:row-span-2">
              <Image 
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="House keys"
                fill
                className="rounded-2xl object-cover"
              />
            </div>
            
            <div className="hidden lg:block w-full relative h-full">
              <Image 
                src="https://images.unsplash.com/photo-1449844908441-8829872d2607?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="City buildings"
                fill
                className="rounded-2xl object-cover"
              />
            </div>
            
            <div className="hidden lg:block w-full relative h-full">
              <Image 
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Modern living room"
                fill
                className="rounded-2xl object-cover"
              />
            </div>
          </div>

          {/* Right Column: Content & Features */}
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900 dark:text-white leading-tight">
              Découvrez ce qui distingue notre expertise immobilière
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-10 text-lg">
              Nos professionnels chevronnés, dotés d'une connaissance approfondie du marché, vous accompagnent à chaque étape de votre projet immobilier.
            </p>

            <div className="flex flex-col gap-8">
              {/* Feature 1 */}
              <div className="flex items-start gap-4">
                <div className="bg-red-50 dark:bg-red-500/10 text-red-500 w-14 h-14 rounded-2xl flex items-center justify-center shrink-0">
                  <Home className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                    Évaluer vos besoins dès aujourd'hui
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    Notre équipe d'experts vous accompagne pour définir précisément vos critères et trouver le bien qui correspond parfaitement à vos attentes.
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex items-start gap-4">
                <div className="bg-red-50 dark:bg-red-500/10 text-red-500 w-14 h-14 rounded-2xl flex items-center justify-center shrink-0">
                  <CheckCircle className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                    Créer des solutions
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    Nous proposons des solutions sur mesure adaptées à votre budget, afin de concrétiser votre rêve immobilier en toute sérénité.
                  </p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="flex items-start gap-4">
                <div className="bg-red-50 dark:bg-red-500/10 text-red-500 w-14 h-14 rounded-2xl flex items-center justify-center shrink-0">
                  <Users className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                    Atteindre les objectifs visés
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    Grâce à notre expertise et notre réseau étendu, nous mettons tout en œuvre pour vous permettre d'atteindre vos objectifs dans les meilleurs délais.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
