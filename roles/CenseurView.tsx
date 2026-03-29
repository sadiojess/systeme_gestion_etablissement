export const CenseurView = () => (
  <div className="flex h-full overflow-hidden">
    <div className="flex-1 p-6 overflow-y-auto">
      <h3 className="font-bold mb-6">Grille Horaire Hebdomadaire</h3>
      <div className="grid grid-cols-6 gap-2 h-[500px]">
        {/* Grille d'emploi du temps style Stripe */}
      </div>
    </div>
    <div className="w-80 border-l border-slate-100 p-6 bg-slate-50/20">
      <h4 className="text-xs font-bold uppercase text-slate-400 mb-4">
        Validations en attente
      </h4>
      <div className="space-y-3">
        <div className="p-3 bg-white border border-slate-200 rounded-lg text-xs">
          <p className="font-bold">Mathématiques - 3ème A</p>
          <p className="text-slate-500 mb-2">Saisie terminée par M. Atangana</p>
          <button className="w-full py-1.5 bg-indigo-600 text-white rounded">
            Publier le bulletin
          </button>
        </div>
      </div>
    </div>
  </div>
);
