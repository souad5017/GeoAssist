import { useParams, Link } from "react-router-dom";
import { useIntervention } from "../../hooks/useIntervention";
import { useAuth } from "../../context/AuthContext";

const statusLabels = {
    a_prendre_en_charge: "À prendre en charge",
    affectee: "Affectée",
    en_cours: "En cours",
    terminee: "Terminée",
};

const statusStyles = {
    a_prendre_en_charge: "bg-orange-100 text-orange-700 border-orange-200",
    affectee: "bg-yellow-100 text-yellow-700 border-yellow-200",
    en_cours: "bg-blue-100 text-blue-700 border-blue-200",
    terminee: "bg-green-100 text-green-700 border-green-200",
};

function InterventionDetail() {
    const { id } = useParams();

    const { user } = useAuth();

    const retourPath =
        user?.role === "technicien"
            ? "/technicien/missions"
            : "/client/interventions";
    const {
        data: intervention,
        isLoading,
        isError,
    } = useIntervention(id);

    if (isLoading) {
        return (
            <div className="flex min-h-64 items-center justify-center">
                <p className="animate-pulse text-gray-500">
                    Chargement de l'intervention...
                </p>
            </div>
        );
    }

    if (isError || !intervention) {
        return (
            <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-600">
                Impossible de charger cette intervention.
                <Link
                    to={retourPath}
                    className="mt-3 block font-semibold underline"
                >
                    Retour aux interventions
                </Link>
            </div>
        );
    }

    return (
        <div className="space-y-7">

            {/* Header */}
            <div>
                <Link
                    to={retourPath}
                    className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-orange-500"
                >
                    ← Retour aux interventions
                </Link>

                <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <p className="mb-2 text-sm font-medium text-orange-500">
                            Détails du signalement
                        </p>

                        <h1 className="text-2xl font-bold text-gray-800">
                            {intervention.titre}
                        </h1>

                        <p className="mt-2 text-sm text-gray-500">
                            Créé le{" "}
                            {new Date(intervention.dateCreation).toLocaleString("fr-FR")}
                        </p>
                    </div>

                    <span
                        className={`w-fit rounded-full border px-4 py-2 text-sm font-semibold ${statusStyles[intervention.statut] ||
                            "bg-gray-100 text-gray-600 border-gray-200"
                            }`}
                    >
                        {statusLabels[intervention.statut] || intervention.statut}
                    </span>
                </div>
            </div>

            {/* Informations principales */}
            <div className="grid gap-6 lg:grid-cols-3">

                <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:col-span-2">
                    <div className="mb-5 flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-xl">
                            🔧
                        </div>

                        <h2 className="text-lg font-bold text-gray-800">
                            Informations de l'intervention
                        </h2>
                    </div>

                    <div className="space-y-5">
                        <div>
                            <p className="mb-2 text-sm font-medium text-gray-400">
                                Description
                            </p>

                            <p className="leading-7 text-gray-700">
                                {intervention.description}
                            </p>
                        </div>

                        <div className="border-t border-gray-100 pt-5">
                            <p className="mb-2 text-sm font-medium text-gray-400">
                                Site concerné
                            </p>

                            <p className="font-semibold text-gray-800">
                                📍 {intervention.site?.nom}
                            </p>

                            <p className="mt-1 text-sm text-gray-500">
                                {intervention.site?.adresse}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Secteur */}
                <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

                    <h2 className="mb-4 text-lg font-bold text-gray-800">
                        Secteur
                    </h2>

                    <p className="text-xl font-bold text-orange-500">
                        {intervention.secteur?.libelle}
                    </p>

                    <p className="mt-2 text-sm text-gray-500">
                        Code : {intervention.secteur?.code}
                    </p>
                </div>
            </div>

            {/* Historique */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-xl">
                        📋
                    </div>

                    <div>
                        <h2 className="text-lg font-bold text-gray-800">
                            Historique de l'intervention
                        </h2>

                        <p className="text-sm text-gray-500">
                            Suivi des changements de statut
                        </p>
                    </div>
                </div>

                {intervention.historique?.length > 0 ? (
                    <div className="relative ml-3 space-y-6 border-l-2 border-orange-100 pl-6">
                        {intervention.historique.map((item) => (
                            <div key={item._id} className="relative">
                                <span className="absolute -left-[33px] top-1 h-4 w-4 rounded-full border-2 border-white bg-orange-500 ring-2 ring-orange-100" />

                                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                                    <span
                                        className={`w-fit rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles[item.statut] ||
                                            "bg-gray-100 text-gray-600 border-gray-200"
                                            }`}
                                    >
                                        {statusLabels[item.statut] || item.statut}
                                    </span>

                                    <span className="text-xs text-gray-400">
                                        {new Date(item.date).toLocaleString("fr-FR")}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="rounded-xl bg-gray-50 p-5 text-center text-sm text-gray-500">
                        Aucun historique disponible.
                    </p>
                )}
            </div>

        </div>
    );
}

export default InterventionDetail;