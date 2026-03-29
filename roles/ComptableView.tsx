// roles/ComptableDashboard.tsx
export const ComptableView = () => (
  <div className="flex h-full">
    {/* Liste des transactions (Gauche) */}
    <div className="w-2/3 border-r border-slate-100 flex flex-col">
      <div className="p-4 border-b border-slate-100 bg-slate-50/50">
        <input
          placeholder="Filtrer par matricule..."
          className="w-full p-2 text-sm border rounded"
        />
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {/* Liste des paiements du jour */}
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="text-slate-400 border-b border-slate-50">
              <th className="py-2">Élève</th>
              <th>Motif</th>
              <th>Montant</th>
              <th>Heure</th>
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
              <tr
                key={i}
                className="border-b border-slate-50 hover:bg-slate-50 cursor-pointer transition-colors"
              >
                <td className="py-3 font-semibold text-slate-700">
                  Abena Marc
                </td>
                <td>Scolarité T1</td>
                <td className="font-mono font-bold text-emerald-600">
                  45,000 F
                </td>
                <td className="text-xs text-slate-400">10:45</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>

    {/* Panneau de saisie rapide (Droite) */}
    <div className="w-1/3 p-6 bg-slate-50/20">
      <h3 className="font-bold text-sm mb-6 uppercase tracking-widest text-slate-400">
        Nouvel Enregistrement
      </h3>
      <div className="space-y-4">
        <div className="space-y-1">
          <label className="text-[10px] font-bold uppercase text-slate-400">
            Matricule Élève
          </label>
          <input className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 ring-indigo-500/20 outline-none" />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-bold uppercase text-slate-400">
            Montant Versé
          </label>
          <input
            className="w-full p-3 border border-slate-200 rounded-lg text-2xl font-bold font-mono"
            placeholder="0.00"
          />
        </div>
        <button className="w-full py-4 bg-slate-900 text-white rounded-lg font-bold shadow-xl shadow-slate-200 hover:bg-black transition-all">
          Valider & Imprimer Reçu
        </button>
      </div>
    </div>
  </div>
);
