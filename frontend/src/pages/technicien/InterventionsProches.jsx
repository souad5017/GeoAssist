import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import api from "../../services/api";
import { useTakeIntervention } from "../../hooks/useTakeIntervention";

function InterventionsProches() {
    const [rayon, setRayon] = useState(10);

    const takeMutation = useTakeIntervention();
    const { data: interventions = [], isLoading, isError, error, refetch,
    } = useQuery({
        queryKey: ["interventions-proches", rayon],
        queryFn: async () => {
            const response = await api.get("/interventions/proches", {
                params: { rayon },
            });

            return response.data.interventions ?? response.data;
        },
    });

    return (
        <div className="p-6">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800">
                    Interventions proches
                </h1>
                <p className="mt-1 text-gray-500">
                    Trouvez les interventions disponibles autour de vous.
                </p>
            </div>

            <div className="mb-6 flex flex-wrap items-end gap-4 rounded-xl bg-white p-5 shadow-sm">
                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Rayon de recherche (km)
                    </label>

                    <input
                        type="number"
                        min="0.1"
                        max="50"
                        step="0.1"
                        value={rayon}
                        onChange={(e) => setRayon(e.target.value)}
                        className="rounded-lg border p-2"
                    />
                </div>

                <button
                    onClick={() => refetch()}
                    className="rounded-lg bg-orange-500 px-5 py-2 text-white hover:bg-orange-600"
                >
                    Rechercher
                </button>
            </div>

            {isLoading && (
                <p className="text-gray-500">Chargement...</p>
            )}

            {isError && (
                <p className="rounded-lg bg-red-50 p-4 text-red-600">
                    {error.response?.data?.message ||
                        "Erreur lors du chargement des interventions."}
                </p>
            )}

            {!isLoading && !isError && interventions.length === 0 && (
                <div className="rounded-xl bg-white p-8 text-center shadow-sm">
                    <p className="text-gray-500">
                        Aucune intervention trouvée dans ce rayon.
                    </p>
                </div>
            )}

            <div className="grid gap-4 md:grid-cols-2">
                {interventions.map((intervention) => (
                    <div
                        key={intervention._id}
                        className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
                    >
                        <h2 className="text-lg font-semibold text-gray-800">
                            {intervention.titre}
                        </h2>

                        <p className="mt-2 text-sm text-gray-600">
                            {intervention.site?.nom}
                        </p>

                        <p className="mt-1 text-sm text-gray-500">
                            Secteur : {intervention.secteur?.libelle}
                        </p>

                        <p className="mt-3 font-semibold text-orange-600">
                            Distance : {intervention.distanceKm} km
                        </p>
                        <button
                            onClick={() =>
                                takeMutation.mutate({
                                    id: intervention._id,
                                    rayon: Number(rayon),
                                })
                            }
                            disabled={takeMutation.isPending}
                            className="mt-4 w-full rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700 disabled:opacity-50"
                        >
                            {takeMutation.isPending
                                ? "Chargement..."
                                : "Prendre en charge"}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default InterventionsProches;