import { useState } from "react";
import { useInterventions } from "../../hooks/useInterventions";
import { useSecteurs } from "../../hooks/useSecteurs";

export default function MesInterventions() {
    const [filters, setFilters] = useState({ statut: "", secteur: "" });

    const { data: interventions = [], isLoading, isError, error} = useInterventions(filters);

    const { data: secteurs = [] } = useSecteurs();

    const handleChange = (e) => {
        setFilters({
            ...filters,
            [e.target.name]: e.target.value,
        });
    };

    if (isLoading) return <p>Chargement des interventions...</p>;

    if (isError) {
        return <p className="text-red-500">{error.message}</p>;
    }

    return (
        <div>
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800">
                    Mes interventions
                </h1>
                <p className="mt-1 text-gray-500">
                    Consultez et suivez vos signalements.
                </p>
            </div>

            {/* Filtres */}
            <div className="mb-6 flex flex-wrap gap-4">
                <select
                    name="statut"
                    value={filters.statut}
                    onChange={handleChange}
                    className="rounded-lg border border-gray-200 bg-white px-4 py-3"
                >
                    <option value="">Tous les statuts</option>
                    <option value="a_prendre_en_charge">
                        À prendre en charge
                    </option>
                    <option value="affectee">Affectée</option>
                    <option value="en_cours">En cours</option>
                    <option value="terminee">Terminée</option>
                </select>

                <select
                    name="secteur"
                    value={filters.secteur}
                    onChange={handleChange}
                    className="rounded-lg border border-gray-200 bg-white px-4 py-3"
                >
                    <option value="">Tous les secteurs</option>

                    {secteurs.map((secteur) => (
                        <option key={secteur._id} value={secteur._id}>
                            {secteur.libelle}
                        </option>
                    ))}
                </select>
            </div>

            {/* Liste des interventions */}
            {interventions.length === 0 ? (
                <p className="rounded-xl bg-white p-6 text-gray-500">
                    Aucune intervention trouvée.
                </p>
            ) : (
                <div className="grid gap-5 md:grid-cols-2">
                    {interventions.map((intervention) => (
                        <div
                            key={intervention._id}
                            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
                        >
                            <div className="mb-3 flex justify-between">
                                <span className="text-sm text-orange-600">
                                    {intervention.secteur?.libelle || "Secteur"}
                                </span>

                                <span className="rounded-full bg-orange-100 px-3 py-1 text-xs text-orange-600">
                                    {intervention.statut}
                                </span>
                            </div>

                            <h2 className="mb-2 text-lg font-semibold text-gray-800">
                                {intervention.titre}
                            </h2>

                            <p className="mb-3 text-sm text-gray-500">
                                {intervention.description}
                            </p>

                            <p className="text-sm text-gray-400">
                                Site : {intervention.site?.nom || "Non renseigné"}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}