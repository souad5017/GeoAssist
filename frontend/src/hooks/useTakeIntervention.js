
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../services/api";
import { toast } from "sonner";

export function useTakeIntervention() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ id, rayon }) => {
            const response = await api.patch(
                `/interventions/${id}/prise-en-charge`,
                { rayon }
            );

            return response.data;
        },

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["interventions-proches"],
            });

            queryClient.invalidateQueries({
                queryKey: ["interventions"],
            });

            toast.success("Intervention prise en charge avec succès !");
        },

        onError: (error) => {
            toast.error(
                error.response?.data?.message ||
                "Impossible de prendre en charge cette intervention."
            );
        },
    });
}
