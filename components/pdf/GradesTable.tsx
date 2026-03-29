// components/pdf/GradesTable.tsx
export const GradesTable = ({ grades }: { grades: any[] }) => (
  <table className="w-full border-collapse mb-6">
    <thead>
      <tr className="bg-slate-100 text-[9px] font-bold uppercase">
        <th className="border border-slate-300 p-2 text-left">Matières</th>
        <th className="border border-slate-300 p-2">Note/20</th>
        <th className="border border-slate-300 p-2">Coef</th>
        <th className="border border-slate-300 p-2">N x Coef</th>
        <th className="border border-slate-300 p-2">Rang</th>
        <th className="border border-slate-300 p-2 text-left">Appréciation</th>
        <th className="border border-slate-300 p-2">Signature</th>
      </tr>
    </thead>
    <tbody className="text-[10px]">
      {grades.map((g, i) => (
        <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50/50"}>
          <td className="border border-slate-300 p-2 font-bold">{g.subject}</td>
          <td className="border border-slate-300 p-2 text-center font-black">
            {g.value}
          </td>
          <td className="border border-slate-300 p-2 text-center">{g.coef}</td>
          <td className="border border-slate-300 p-2 text-center">{g.total}</td>
          <td className="border border-slate-300 p-2 text-center">{g.rank}</td>
          <td className="border border-slate-300 p-2 italic text-slate-600">
            {g.comment}
          </td>
          <td className="border border-slate-300 p-2"></td>
        </tr>
      ))}
    </tbody>
  </table>
);
