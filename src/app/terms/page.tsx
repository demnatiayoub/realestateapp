export default function TermsPage() {
  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white dark:bg-slate-900 rounded-[2rem] p-8 md:p-12 shadow-sm border border-slate-100 dark:border-slate-800">
        <h1 className="text-4xl md:text-5xl font-black mb-8 text-primary">Termes et Conditions</h1>
        <div className="space-y-8 text-slate-600 dark:text-slate-400">
          <section>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">1. Acceptation des conditions</h2>
            <p className="leading-relaxed">En accédant et en utilisant le site Web Antigravity, vous acceptez d'être lié par les présents Termes et Conditions d'utilisation, toutes les lois et réglementations applicables, et acceptez d'être responsable du respect de toute loi locale applicable.</p>
          </section>
          
          <section>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">2. Utilisation de la licence</h2>
            <p className="leading-relaxed">La permission est accordée de télécharger temporairement une copie des documents (informations ou logiciels) sur le site Web d'Antigravity à des fins de visualisation transitoire personnelle et non commerciale uniquement.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">3. Clause de non-responsabilité</h2>
            <p className="leading-relaxed">Les documents sur le site Web d'Antigravity sont fournis "tels quels". Antigravity ne donne aucune garantie, expresse ou implicite, et rejette par la présente et annule toutes les autres garanties, y compris, sans limitation, les garanties implicites de qualité marchande, d'adéquation à un usage particulier ou de non-violation de la propriété intellectuelle ou d'autres violations des droits.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
