import { useQuery } from "@tanstack/react-query";
import api from "../services/api";


export function useSites() {
    return useQuery({
        queryKey: ["sites"],
        queryFn: async () => {
            const response = await api.get("/sites");
            return response.data.sites;
        },
    });
}