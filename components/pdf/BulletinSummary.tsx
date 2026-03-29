// components/pdf/BulletinSummary.tsx
export const BulletinSummary = ({ stats }: { stats: any }) => (
  <div className="grid grid-cols-12 gap-4">
    {/* Statistiques à gauche */}
    <div className="col-span-8 border border-slate-900 rounded-lg p-4 grid grid-cols-2 gap-4">
      <div>
        <p className="text-[9px] font-bold uppercase text-slate-500">
          Moyenne de l'élève
        </p>
        <p className="text-2xl font-black text-slate-900">
          {stats.average} / 20
        </p>
      </div>
      <div>
        <p className="text-[9px] font-bold uppercase text-slate-500">
          Rang de l'élève
        </p>
        <p className="text-2xl font-black text-indigo-600">
          {stats.rank}{" "}
          <span className="text-xs text-slate-400 font-normal">
            sur {stats.totalStudents}
          </span>
        </p>
      </div>
      <div className="col-span-2 h-px bg-slate-100" />
      <div className="col-span-2 grid grid-cols-3 text-[9px] font-bold uppercase">
        <p>Moy. Classe: {stats.classAverage}</p>
        <p>Moy. Plus Forte: {stats.maxAverage}</p>
        <p>Moy. Plus Faible: {stats.minAverage}</p>
      </div>
    </div>

    {/* Signatures à droite */}
    <div className="col-span-4 flex flex-col justify-between items-center text-center">
      <div className="space-y-1">
        <p className="text-[10px] font-bold uppercase">Le Proviseur</p>
        <div className="h-20 w-32 border border-dashed border-slate-200 rounded flex items-center justify-center text-[8px] text-slate-300 italic">
          Cachet et Signature
        </div>
      </div>
      <p className="text-[9px] font-mono text-slate-400">ID: ED-2024-X982-B</p>
    </div>
  </div>
);
