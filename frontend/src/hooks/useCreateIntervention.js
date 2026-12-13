import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../services/api";
import { toast } from "sonner";

export function useCreateIntervention() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (newIntervention) => {
            const response = await api.post(
                "/interventions",
                newIntervention
            );

            return response.data;
        },

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["interventions"],
            });

            toast.success("Signalement créé avec succès !");
        },

        onError: () => {
            toast.error("Erreur lors de la création du signalement !");
        },
    });
}