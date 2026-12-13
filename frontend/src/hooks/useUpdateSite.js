import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../services/api";
import { toast } from "sonner";

export function useUpdateSite() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ id, updatedSite }) => {
            const response = await api.post( `/sites/${id}`, updatedSite
            );
            return response.data;
        },

        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["sites"]});
            toast.success("Site modifié avec succès !");
        },

        onError: () => {
            toast.error("Erreur lors de la modification du site !");
        },
    });
}