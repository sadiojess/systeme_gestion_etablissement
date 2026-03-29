// hooks/useStudents.ts
import { useQuery } from "@tanstack/react-query";
import { useAppStore } from "@/store/useAppStore";

export const useStudents = (classId: string) => {
  const { schoolId } = useAppStore((state) => state.user) || {};

  return useQuery({
    queryKey: ["students", schoolId, classId],
    queryFn: async () => {
      const response = await fetch(
        `/api/students?schoolId=${schoolId}&classId=${classId}`,
      );
      if (!response.ok) throw new Error("Erreur lors du chargement des élèves");
      return response.json();
    },
    enabled: !!schoolId && !!classId, // Ne s'exécute que si on a les IDs
    staleTime: 1000 * 60 * 5, // Les données sont considérées comme "fraîches" pendant 5 min
  });
};
