// roles/ProviseurDashboard.tsx
export const ProviseurView = () => (
  <div className="flex flex-col h-full">
    {/* Barre d'outils interne */}
    <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
      <h3 className="font-bold text-slate-800">
        Vue d'ensemble de l'établissement
      </h3>
      <button className="bg-indigo-600 text-white px-3 py-1.5 rounded text-xs font-bold">
        Exporter Rapport Annuel
      </button>
    </div>

    {/* Contenu - Pas de scroll global, overflow interne si besoin */}
    <div className="flex-1 p-6 grid grid-cols-12 gap-6 overflow-hidden">
      {/* Stats rapides */}
      <div className="col-span-12 grid grid-cols-4 gap-4">
        {[
          { label: "Effectif Total", val: "1,240" },
          { label: "Taux Réussite", val: "84%" },
          { label: "Recouvrement", val: "72%" },
          { label: "Profs Présents", val: "42/45" },
        ].map((s, i) => (
          <div
            key={i}
            className="p-4 border border-slate-100 rounded-lg bg-white"
          >
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              {s.label}
            </p>
            <p className="text-2xl font-bold text-slate-900">{s.val}</p>
          </div>
        ))}
      </div>

      {/* Graphique Central (Simulé) */}
      <div className="col-span-8 border border-slate-100 rounded-lg p-4 flex flex-col">
        <p className="text-xs font-bold mb-4">
          Évolution des performances par séquence
        </p>
        <div className="flex-1 bg-slate-50 rounded-md relative overflow-hidden">
          {/* Canvas Three.js ou Chart.js ici */}
        </div>
      </div>

      {/* Alertes Récentes */}
      <div className="col-span-4 border border-slate-100 rounded-lg p-4 flex flex-col overflow-hidden">
        <p className="text-xs font-bold mb-4 uppercase text-rose-500 tracking-tighter">
          Alertes Critiques
        </p>
        <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-thin">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="p-3 bg-rose-50 border-l-2 border-rose-500 rounded text-xs"
            >
              Retard massif constaté en Terminale C - Séquence 3
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);
