import { useState } from "react";
import { useInterventions } from "../../hooks/useInterventions";
import { useSecteurs } from "../../hooks/useSecteurs";
import { Link } from "react-router-dom";

const statusStyles = {
    a_prendre_en_charge: "bg-orange-100 text-orange-700 border-orange-200",
    affectee: "bg-yellow-100 text-yellow-700 border-yellow-200",
    en_cours: "bg-blue-100 text-blue-700 border-blue-200",
    terminee: "bg-green-100 text-green-700 border-green-200",
};

const statusLabels = {
    a_prendre_en_charge: "À prendre en charge",
    affectee: "Affectée",
    en_cours: "En cours",
    terminee: "Terminée",
};

export default function MesInterventions() {
    const [filters, setFilters] = useState({ statut: "", secteur: "" });

    const {
        data: interventions = [],
        isLoading,
        isError,
        error,
    } = useInterventions(filters);

    const { data: secteurs = [] } = useSecteurs();

    const handleChange = (e) => {
        setFilters({
            ...filters,
            [e.target.name]: e.target.value,
        });
    };

    if (isLoading) {
        return (
            <div className="flex min-h-64 items-center justify-center">
                <p className="text-gray-500 animate-pulse">
                    Chargement des interventions...
                </p>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-600">
                {error.message || "Erreur lors du chargement des interventions."}
            </div>
        );
    }

    return (
        <div className="space-y-7">

            {/* Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        Mes interventions
                    </h1>
                    <p className="mt-2 text-sm text-gray-500">
                        Consultez et suivez l'évolution de vos signalements.
                    </p>
                </div>

                <Link
                    to="/client/signaler"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600"
                >
                    <span className="text-lg">+</span>
                    Signaler une panne
                </Link>
            </div>

            {/* Filters */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                <div className="mb-4 flex items-center gap-2">
                    <span className="text-lg">⚙️</span>
                    <h2 className="font-semibold text-gray-800">
                        Filtrer les interventions
                    </h2>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-600">
                            Statut
                        </label>

                        <select
                            name="statut"
                            value={filters.statut}
                            onChange={handleChange}
                            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                        >
                            <option value="">Tous les statuts</option>
                            <option value="a_prendre_en_charge">
                                À prendre en charge
                            </option>
                            <option value="affectee">Affectée</option>
                            <option value="en_cours">En cours</option>
                            <option value="terminee">Terminée</option>
                        </select>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-600">
                            Secteur
                        </label>

                        <select
                            name="secteur"
                            value={filters.secteur}
                            onChange={handleChange}
                            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                        >
                            <option value="">Tous les secteurs</option>

                            {secteurs.map((secteur) => (
                                <option key={secteur._id} value={secteur._id}>
                                    {secteur.libelle}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Results */}
            <div>
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-semibold text-gray-800">
                        Liste des interventions
                    </h2>

                    <span className="rounded-full bg-orange-50 px-3 py-1 text-sm font-semibold text-orange-600">
                        {interventions.length} résultat(s)
                    </span>
                </div>

                {interventions.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center">
                        <div className="mb-3 text-4xl">📋</div>

                        <h3 className="font-semibold text-gray-700">
                            Aucune intervention trouvée
                        </h3>

                        <p className="mt-2 text-sm text-gray-500">
                            Essayez de modifier vos filtres ou signalez une nouvelle panne.
                        </p>

                        <Link
                            to="/client/signaler"
                            className="mt-5 inline-block rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                        >
                            Signaler une panne
                        </Link>
                    </div>
                ) : (
                    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                        {interventions.map((intervention) => (
                            <Link
                                key={intervention._id}
                                to={`/client/interventions/${intervention._id}`}
                                className="group block"
                            >
                                <div className="h-full rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg">

                                    <div className="mb-4 flex items-start justify-between gap-3">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-xl">
                                            🔧
                                        </div>

                                        <span
                                            className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles[intervention.statut] ||
                                                "bg-gray-100 text-gray-600 border-gray-200"
                                                }`}
                                        >
                                            {statusLabels[intervention.statut] ||
                                                intervention.statut}
                                        </span>
                                    </div>

                                    <h3 className="mb-2 text-lg font-bold text-gray-800 transition group-hover:text-orange-600">
                                        {intervention.titre}
                                    </h3>

                                    <p className="mb-5 line-clamp-2 text-sm leading-6 text-gray-500">
                                        {intervention.description}
                                    </p>

                                    <div className="space-y-3 border-t border-gray-100 pt-4">
                                        <div className="flex items-center gap-3 text-sm text-gray-600">
                                            <span>📍</span>
                                            <span>
                                                {intervention.site?.nom || "Site non disponible"}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-3 text-sm text-gray-600">
                                            <span>🏙️</span>
                                            <span>
                                                {intervention.secteur?.libelle || "Secteur non disponible"}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                                        <span className="text-xs text-gray-400">
                                            {new Date(intervention.dateCreation).toLocaleDateString("fr-FR")}
                                        </span>

                                        <span className="text-sm font-semibold text-orange-500 transition group-hover:translate-x-1">
                                            Détails →
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}