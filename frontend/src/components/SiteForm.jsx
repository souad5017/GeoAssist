import { useState } from "react";
import { useAddSite } from "../hooks/useAddSite";
import { useSecteurs } from "../hooks/useSecteurs"
import { useEffect } from "react";
import { useUpdateSite } from "../hooks/useUpdateSite";

export default function SiteForm({ setShowForm, siteToEdit, isEditing }) {
    const { data: secteurs = [] } = useSecteurs()
    const addSiteMutation = useAddSite()
    const updateSiteMutation = useUpdateSite();

    const [formData, setFormData] = useState({
        nom: "",
        adresse: "",
        secteur: "",
        latitude: "",
        longitude: "",
    });

    useEffect(() => {
        if (isEditing && siteToEdit) {
            setFormData({
                nom: siteToEdit.nom || "",
                adresse: siteToEdit.adresse || "",
                secteur: siteToEdit.secteur?._id || "",
                latitude: siteToEdit.localisation?.coordinates?.[1] || "",
                longitude: siteToEdit.localisation?.coordinates?.[0] || "",
            });
        }
    }, [siteToEdit, isEditing]);


    const handleSubmit = (e) => {
        e.preventDefault();

        if (isEditing) {
            updateSiteMutation.mutate(
                {
                    id: siteToEdit._id,
                    updatedSite: {
                        nom: formData.nom,
                        adresse: formData.adresse,
                    },
                },
                {
                    onSuccess: () => {
                        setShowForm(false);
                    },
                }
            );
        } else {
            const newSite = {
                nom: formData.nom,
                adresse: formData.adresse,
                secteur: formData.secteur,
                localisation: {
                    type: "Point",
                    coordinates: [
                        Number(formData.longitude),
                        Number(formData.latitude),
                    ],
                },
            };

            addSiteMutation.mutate(newSite, {
                onSuccess: () => {
                    setFormData({
                        nom: "",
                        adresse: "",
                        secteur: "",
                        latitude: "",
                        longitude: "",
                    });

                    setShowForm(false);
                },
            });
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };


    return (
        <form
            onSubmit={handleSubmit}
            className="mb-8 rounded-2xl bg-white p-6 shadow-sm"
        >
            <h2 className="mb-5 text-xl font-semibold text-gray-800">
                {isEditing ? "Modifier le site" : "Ajouter un nouveau site"}
            </h2>

            <div className="grid gap-4 md:grid-cols-2">

                {/* Nom */}
                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Nom du site
                    </label>

                    <input
                        type="text"
                        name="nom"
                        value={formData.nom}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border p-3 outline-none focus:border-orange-500"
                        placeholder="Ex: Site Casablanca"
                    />
                </div>

                {/* Adresse */}
                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Adresse
                    </label>

                    <input
                        type="text"
                        name="adresse"
                        value={formData.adresse}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border p-3 outline-none focus:border-orange-500"
                        placeholder="Ex: Maarif, Casablanca"
                    />
                </div>
                {console.log(isEditing)}
                {!isEditing && (
                    <>
                        {/* Secteur */}
                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Secteur
                            </label>

                            <select
                                name="secteur"
                                value={formData.secteur}
                                onChange={handleChange}
                                required
                                className="w-full rounded-lg border bg-white p-3 outline-none focus:border-orange-500"
                            >
                                <option value="">Choisir un secteur</option>

                                {secteurs.map((secteur) => (
                                    <option
                                        key={secteur._id}
                                        value={secteur._id}
                                    >
                                        {secteur.libelle}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Latitude */}
                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Latitude
                            </label>

                            <input
                                type="number"
                                step="any"
                                name="latitude"
                                value={formData.latitude}
                                onChange={handleChange}
                                required
                                min="-90"
                                max="90"
                                className="w-full rounded-lg border p-3 outline-none focus:border-orange-500"
                                placeholder="Ex: 33.586"
                            />
                        </div>

                        {/* Longitude */}
                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Longitude
                            </label>

                            <input
                                type="number"
                                step="any"
                                name="longitude"
                                value={formData.longitude}
                                onChange={handleChange}
                                required
                                min="-180"
                                max="180"
                                className="w-full rounded-lg border p-3 outline-none focus:border-orange-500"
                                placeholder="Ex: -7.632"
                            />
                        </div>
                    </>
                )}


            </div>

            {(addSiteMutation.isError || updateSiteMutation.isError) && (
                <p className="mt-4 text-sm text-red-500">
                    {isEditing
                        ? updateSiteMutation.error?.response?.data?.message ||
                        "Erreur lors de la modification du site."
                        : addSiteMutation.error?.response?.data?.message ||
                        "Erreur lors de l'ajout du site."}
                </p>
            )}

            <button
                type="submit"
                disabled={addSiteMutation.isPending || updateSiteMutation.isPending}
                className="mt-6 rounded-lg bg-[#E85D3F] px-6 py-3 font-medium text-white hover:bg-[#D94A32] disabled:opacity-50"
            >
                {addSiteMutation.isPending || updateSiteMutation.isPending
                    ? "En cours..."
                    : isEditing
                        ? "Enregistrer les modifications"
                        : "Ajouter le site"}
            </button>
        </form>
    )
}