import { ContactForm } from '@/components/ContactForm';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black mb-4">Contactez-nous</h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto">Notre équipe est à votre disposition pour répondre à toutes vos questions et vous accompagner dans vos projets immobiliers.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white dark:bg-slate-900 rounded-[2rem] p-8 md:p-12 shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="space-y-10">
            <div>
              <h2 className="text-3xl font-bold mb-8">Nos Coordonnées</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 text-primary p-4 rounded-2xl flex-shrink-0">
                    <MapPin className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-1">Notre Agence</h3>
                    <p className="text-slate-500 text-lg">123 Avenue Mohammed V<br/>Casablanca, 20000<br/>Maroc</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 text-primary p-4 rounded-2xl flex-shrink-0">
                    <Phone className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-1">Téléphone</h3>
                    <p className="text-slate-500 text-lg">+212 5 22 00 00 00<br/>Lun-Ven, 9h à 18h</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 text-primary p-4 rounded-2xl flex-shrink-0">
                    <Mail className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-1">E-mail</h3>
                    <p className="text-slate-500 text-lg">contact@antigravity.ma<br/>Support 24/7</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-950 p-6 md:p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 flex flex-col justify-center">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
