import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../services/api";
import { toast } from "sonner";

export function useUpdateInterventionStatus() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ id, statut }) => {
            const response = await api.patch(
                `/interventions/${id}/statut`,
                { statut }
            );

            return response.data;
        },

        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({
                queryKey: ["interventions"],
            });

            queryClient.invalidateQueries({
                queryKey: ["intervention", variables.id],
            });

            toast.success("Statut mis à jour avec succès !");
        },

        onError: (error) => {
            toast.error(
                error.response?.data?.message ||
                "Erreur lors de la mise à jour du statut."
            );
        },
    });
}