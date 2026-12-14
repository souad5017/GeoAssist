import { useInterventions } from "../../hooks/useInterventions";
import { useUpdateInterventionStatus } from "../../hooks/useUpdateInterventionStatus";
import { Link } from "react-router-dom";

const statusConfig = {
    affectee: {
        label: "Affectée",
        style: "bg-blue-100 text-blue-700",
    },
    en_cours: {
        label: "En cours",
        style: "bg-orange-100 text-orange-700",
    },
    terminee: {
        label: "Terminée",
        style: "bg-green-100 text-green-700",
    },
};

function MesMissions() {
    const {
        data: interventions = [],
        isLoading,
        isError,
        error,
    } = useInterventions();

    const updateStatus = useUpdateInterventionStatus();

    const handleStart = (id) => {
        updateStatus.mutate({
            id,
            statut: "en_cours",
        });
    };

    const handleFinish = (id) => {
        updateStatus.mutate({
            id,
            statut: "terminee",
        });
    };

    if (isLoading) {
        return (
            <div className="flex min-h-[300px] items-center justify-center">
                <p className="text-gray-500">Chargement des missions...</p>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="rounded-xl bg-red-50 p-5 text-red-700">
                {error?.response?.data?.message ||
                    "Impossible de charger les missions."}
            </div>
        );
    }

    return (
        <div className="space-y-6">

            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-800">
                    Mes missions
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Consultez et gérez les interventions qui vous sont
                    attribuées.
                </p>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                    <p className="text-sm text-gray-500">
                        Total des missions
                    </p>

                    <p className="mt-2 text-3xl font-bold text-gray-800">
                        {interventions.length}
                    </p>
                </div>

                <div className="rounded-xl border border-blue-100 bg-blue-50 p-5">
                    <p className="text-sm text-blue-600">
                        Affectées
                    </p>

                    <p className="mt-2 text-3xl font-bold text-blue-700">
                        {
                            interventions.filter(
                                (item) => item.statut === "affectee"
                            ).length
                        }
                    </p>
                </div>

                <div className="rounded-xl border border-orange-100 bg-orange-50 p-5">
                    <p className="text-sm text-orange-600">
                        En cours
                    </p>

                    <p className="mt-2 text-3xl font-bold text-orange-700">
                        {
                            interventions.filter(
                                (item) => item.statut === "en_cours"
                            ).length
                        }
                    </p>
                </div>

            </div>

            {/* Missions list */}
            {interventions.length === 0 ? (

                <div className="rounded-xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
                    <h2 className="text-lg font-semibold text-gray-700">
                        Aucune mission pour le moment
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                        Vos interventions attribuées apparaîtront ici.
                    </p>
                </div>

            ) : (

                <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">

                    {interventions.map((intervention) => {

                        const status =
                            statusConfig[intervention.statut] || {
                                label: intervention.statut,
                                style: "bg-gray-100 text-gray-700",
                            };

                        return (
                            <div
                                key={intervention._id}
                                className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md"
                            >

                                {/* Card header */}
                                <div className="flex items-start justify-between gap-3">

                                    <div>
                                        <h2 className="text-lg font-bold text-gray-800">
                                            {intervention.titre}
                                        </h2>

                                        <p className="mt-1 text-xs text-gray-400">
                                            Mission #{intervention._id.slice(-6)}
                                        </p>
                                    </div>

                                    <span
                                        className={`rounded-full px-3 py-1 text-xs font-semibold ${status.style}`}
                                    >
                                        {status.label}
                                    </span>

                                </div>

                                {/* Description */}
                                <p className="mt-4 text-sm leading-6 text-gray-600">
                                    {intervention.description}
                                </p>

                                {/* Site information */}
                                <div className="mt-5 space-y-3 rounded-lg bg-gray-50 p-4">

                                    <div>
                                        <p className="text-xs font-medium text-gray-400">
                                            Site
                                        </p>

                                        <p className="mt-1 text-sm font-semibold text-gray-700">
                                            {intervention.site?.nom || "Non renseigné"}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs font-medium text-gray-400">
                                            Adresse
                                        </p>

                                        <p className="mt-1 text-sm text-gray-700">
                                            {intervention.site?.adresse || "Non renseignée"}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs font-medium text-gray-400">
                                            Secteur
                                        </p>

                                        <p className="mt-1 text-sm text-gray-700">
                                            {intervention.secteur?.libelle || "Non renseigné"}
                                        </p>
                                    </div>

                                </div>

                                {/* Creation date */}
                                <p className="mt-4 text-xs text-gray-400">
                                    Créée le :{" "}
                                    {intervention.dateCreation
                                        ? new Date(
                                            intervention.dateCreation
                                        ).toLocaleDateString("fr-FR")
                                        : "Date inconnue"}
                                </p>

                                {/* Actions */}
                                <div className="mt-5">
                                    <Link
                                        to={`/technicien/missions/${intervention._id}`}
                                        className="mb-3 block w-full rounded-lg border border-gray-300 px-4 py-3 text-center text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                                    >
                                        Voir les détails
                                    </Link>
                                    {intervention.statut === "affectee" && (
                                        <button
                                            onClick={() =>
                                                handleStart(intervention._id)
                                            }
                                            disabled={updateStatus.isPending}
                                            className="w-full rounded-lg bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            {updateStatus.isPending
                                                ? "Mise à jour..."
                                                : "Démarrer la mission"}
                                        </button>
                                    )}

                                    {intervention.statut === "en_cours" && (
                                        <button
                                            onClick={() =>
                                                handleFinish(intervention._id)
                                            }
                                            disabled={updateStatus.isPending}
                                            className="w-full rounded-lg bg-green-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            {updateStatus.isPending
                                                ? "Mise à jour..."
                                                : "Terminer la mission"}
                                        </button>
                                    )}

                                    {intervention.statut === "terminee" && (
                                        <div className="rounded-lg bg-green-50 px-4 py-3 text-center text-sm font-medium text-green-700">
                                            Mission terminée
                                        </div>
                                    )}

                                </div>

                            </div>
                        );
                    })}

                </div>
            )}

        </div>
    );
}

export default MesMissions;