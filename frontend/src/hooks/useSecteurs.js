import { useQuery } from "@tanstack/react-query";
import api from "../services/api";



export function useSecteurs() {
    return useQuery({
        queryKey: ["secteurs"],
        queryFn: async () => {
            const response = await api.get("/secteurs?actif=true");

            return response.data.secteurs.filter(
                (secteur) => secteur.actif === true
            );
        },
    });
}