export const SurveillantView = () => (
  <div className="flex flex-col h-full overflow-hidden">
    <div className="p-6 border-b border-slate-50 flex gap-4">
      <button className="px-4 py-2 bg-rose-50 text-rose-600 rounded-lg text-sm font-bold">
        Pointage des Absences
      </button>
      <button className="px-4 py-2 bg-slate-50 text-slate-600 rounded-lg text-sm font-bold">
        Conseil de Discipline
      </button>
    </div>
    <div className="flex-1 p-6 grid grid-cols-4 gap-4 overflow-y-auto">
      {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <div className="p-4 border border-slate-100 rounded-xl flex items-center justify-between">
          <span className="text-sm font-bold">Élève {i}</span>
          <div className="flex gap-2">
            <div className="w-6 h-6 bg-rose-100 rounded-full flex items-center justify-center text-rose-600 font-bold text-[10px]">
              A
            </div>
            <div className="w-6 h-6 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 font-bold text-[10px]">
              R
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);
