export const PromoterView = () => (
  <div className="flex flex-col h-full p-6 gap-6 overflow-hidden">
    <div className="grid grid-cols-3 gap-6">
      {["Lycée de l'Est", "Collège du Centre", "Primaire Ouest"].map(
        (school) => (
          <div className="p-5 border border-slate-100 rounded-xl bg-slate-50/30">
            <h4 className="font-bold text-slate-800 mb-2">{school}</h4>
            <div className="flex justify-between text-xs text-slate-500 mb-4">
              <span>Recettes: 12.5M</span>
              <span>Passage: 92%</span>
            </div>
            <div className="h-1 bg-slate-200 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-500 w-[75%]" />
            </div>
          </div>
        ),
      )}
    </div>
    <div className="flex-1 bg-white border border-slate-100 rounded-xl p-6">
      <p className="font-bold text-sm mb-4">
        Consolidation Financière du Groupe
      </p>
      {/* Graphique de revenus agrégés */}
    </div>
  </div>
);
