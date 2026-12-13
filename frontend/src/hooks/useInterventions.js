import { useQuery } from "@tanstack/react-query";
import api from "../services/api";

export function useInterventions(filters = {}) {
    return useQuery({
        queryKey: ["interventions", filters],

        queryFn: async () => {
            const response = await api.get("/interventions", {
                params: filters,
            });

            return response.data.interventions;
        },
    });
}