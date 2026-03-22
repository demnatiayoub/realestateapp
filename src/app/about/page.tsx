export default function AboutPage() {
  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white dark:bg-slate-900 rounded-[2rem] p-8 md:p-12 shadow-sm border border-slate-100 dark:border-slate-800">
        <h1 className="text-4xl md:text-5xl font-black mb-8 text-primary">Qui sommes-nous ?</h1>
        <div className="space-y-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
          <p>
            Fondée avec une vision claire de révolutionner le marché immobilier au Maroc, <strong>Antigravity</strong> est plus qu'une simple agence immobilière. Nous sommes vos partenaires de confiance dans l'une des décisions les plus importantes de votre vie.
          </p>
          <p>
            Notre équipe d'experts combine une profonde connaissance du marché local avec des technologies de pointe pour vous offrir une expérience fluide, transparente et personnalisée, que vous cherchiez à acheter, vendre ou louer.
          </p>
          <p>
            Nous croyons fermement que chaque client mérite un accompagnement sur-mesure. Notre engagement envers l'excellence, l'intégrité et la satisfaction client nous pousse à nous dépasser chaque jour pour vous dénicher la perle rare.
          </p>
        </div>
      </div>
    </div>
  );
}
