export const EnseignantView = () => (
  <div className="grid grid-cols-2 h-full divide-x divide-slate-100">
    <div className="p-6 flex flex-col overflow-hidden">
      <h4 className="font-bold mb-4">Cahier de Texte Numérique</h4>
      <textarea
        className="flex-1 p-4 bg-slate-50 border-none rounded-xl text-sm outline-none resize-none"
        placeholder="Décrivez le contenu de la leçon du jour..."
      ></textarea>
      <button className="mt-4 py-2 bg-slate-900 text-white rounded-lg font-bold">
        Enregistrer la séance
      </button>
    </div>
    <div className="p-6 overflow-y-auto">
      <h4 className="font-bold mb-4">Saisie des Notes (6ème B)</h4>
      {/* Tableau de saisie Excel-like */}
    </div>
  </div>
);
