import { useState } from "react";
import { useSites } from "../../hooks/useSites";
import { useCreateIntervention } from "../../hooks/useCreateIntervention";

export default function SignalerPanne() {
    const { data: sites = [], isLoading, isError } = useSites();
    const createMutation = useCreateIntervention();

    const [formData, setFormData] = useState({
        titre: "",
        description: "",
        site: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        createMutation.mutate(formData, {
            onSuccess: () => {
                setFormData({
                    titre: "",
                    description: "",
                    site: "",
                });
            },
        });
    };

    if (isLoading) {
        return <p>Chargement des sites...</p>;
    }

    if (isError) {
        return <p className="text-red-500">Erreur lors du chargement des sites.</p>;
    }

    return (
        <div className="max-w-3xl">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800">
                    Signaler une panne
                </h1>

                <p className="mt-1 text-gray-500">
                    Décrivez le problème rencontré sur l'un de vos sites.
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="rounded-2xl bg-white p-6 shadow-sm"
            >
                {/* Titre */}
                <div className="mb-5">
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        Titre de la panne
                    </label>

                    <input
                        type="text"
                        name="titre"
                        value={formData.titre}
                        onChange={handleChange}
                        required
                        placeholder="Ex : Panne de climatisation"
                        className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-orange-500"
                    />
                </div>

                {/* Description */}
                <div className="mb-5">
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        Description
                    </label>

                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                        rows="4"
                        placeholder="Décrivez le problème..."
                        className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-orange-500"
                    />
                </div>

                {/* Site */}
                <div className="mb-5">
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        Site concerné
                    </label>

                    <select
                        name="site"
                        value={formData.site}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-orange-500"
                    >
                        <option value="">Sélectionner un site</option>

                        {sites.map((site) => (
                            <option key={site._id} value={site._id}>
                                {site.nom} - {site.adresse}
                            </option>
                        ))}
                    </select>
                </div>

                {sites.length === 0 && (
                    <p className="mb-4 text-sm text-orange-600">
                        Vous devez d'abord ajouter un site.
                    </p>
                )}

                {/* Erreur */}
                {createMutation.isError && (
                    <p className="mb-4 text-sm text-red-500">
                        {createMutation.error?.response?.data?.message ||
                            "Erreur lors de la création du signalement."}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={createMutation.isPending || sites.length === 0}
                    className="rounded-lg bg-[#E85D3F] px-6 py-3 font-medium text-white hover:bg-[#D94A32] disabled:opacity-50"
                >
                    {createMutation.isPending
                        ? "Envoi en cours..."
                        : "Envoyer le signalement"}
                </button>
            </form>
        </div>
    );
}