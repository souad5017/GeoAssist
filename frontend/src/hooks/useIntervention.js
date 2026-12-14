import { useQuery } from "@tanstack/react-query";
import api from "../services/api";

export function useIntervention(id) {
    return useQuery({
        queryKey: ["intervention", id],

        queryFn: async () => {
            const response = await api.get(`/interventions/${id}`);

            return response.data.intervention;
        },

        enabled: !!id,
    });
}