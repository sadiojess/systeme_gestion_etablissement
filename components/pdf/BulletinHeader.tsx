// components/pdf/BulletinHeader.tsx
export const BulletinHeader = ({
  school,
  section,
}: {
  school: any;
  section: string;
}) => (
  <div className="flex justify-between items-start border-b-2 border-slate-900 pb-4 mb-6">
    <div className="text-center w-1/3">
      <p className="font-bold text-[10px] uppercase">République du Cameroun</p>
      <p className="italic text-[8px]">Paix - Travail - Patrie</p>
      <div className="h-px bg-slate-300 w-12 mx-auto my-1" />
      <p className="font-bold text-[9px] uppercase">
        {school.delegationRegion}
      </p>
    </div>

    <div className="flex flex-col items-center w-1/3">
      <img
        src={school.logo}
        alt="Logo"
        className="h-16 w-16 object-contain mb-2"
      />
      <h1 className="text-sm font-black uppercase text-center">
        {school.name}
      </h1>
      <p className="text-[9px] font-bold">Année Scolaire : 2023 - 2024</p>
    </div>

    <div className="text-center w-1/3">
      <p className="font-bold text-[10px] uppercase">Republic of Cameroon</p>
      <p className="italic text-[8px]">Peace - Work - Fatherland</p>
      <div className="h-px bg-slate-300 w-12 mx-auto my-1" />
      <p className="font-bold text-[9px] uppercase">
        {section === "EN" ? "Secondary Education" : "Enseignement Secondaire"}
      </p>
    </div>
  </div>
);
