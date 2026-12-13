import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../services/api";
import { toast } from "sonner";


export function useAddSite() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (newSite) => {
            const response = await api.post("/sites", newSite);
            // console.log(response.data)
            return response.data;
        },

        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["sites"] });

            toast.success("Site ajouté avec succès !")
        },
        onError: () => {
            toast.error("Erreur lors de l'ajout du site !");
        }
    });
}