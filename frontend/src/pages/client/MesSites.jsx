import { useQuery } from "@tanstack/react-query";
import api from "../../services/api";
import SiteCard from "../../components/siteCard";

export default function MesSites() {
    const { data, isLoading, isError, error, } = useQuery({
        queryKey: ["sites"],
        queryFn: async () => {
            const response = await api.get("/sites"); return response.data.sites;
        },
    });

    if (isLoading) {
        return <p>Chargement des sites...</p>;
    }

    if (isError) {
        return (
            <p className="text-red-500">
                {error.message}
            </p>
        );
    }

    return (
        <div>
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        Mes Sites
                    </h1>
                    <p className="mt-1 text-gray-500">
                        Gérez vos sites géolocalisés.
                    </p>
                </div>

                <button className="rounded-lg bg-[#E85D3F] px-4 py-2 text-white">
                    + Ajouter un site
                </button>
            </div>

            {data.length === 0 ? (
                <p className="rounded-xl bg-white p-6 text-gray-500">
                    Aucun site trouvé.
                </p>
            ) : (
                <SiteCard data={data}/>
            )}
        </div>
    );
}