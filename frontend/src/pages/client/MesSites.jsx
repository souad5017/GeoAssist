import { useState } from "react";
import SitesCards from "../../components/SitesCards";
import SiteForm from "../../components/SiteForm";
import { useSites } from "../../hooks/useSites";

export default function MesSites() {


    const [showForm, setShowForm] = useState(false);
    const [siteToEdit, setSiteToEdit] = useState(null);


    const { data: sites = [], isLoading, isError, error } = useSites()

    const handleEdit = (site) => {
        setSiteToEdit(site);
        setShowForm(true);
    };
    if (isLoading) return <p>Chargement des sites...</p>;

    if (isError) {
        return <p className="text-red-500">{error.message}</p>;
    }

    return (
        <div>
            {/* Header */}
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        Mes Sites
                    </h1>

                    <p className="mt-1 text-gray-500">
                        Gérez vos sites géolocalisés.
                    </p>
                </div>

                <button
                    onClick={() => {setSiteToEdit(null); setShowForm(!showForm)}}
                    className="rounded-lg bg-[#E85D3F] px-4 py-2 text-white hover:bg-[#D94A32]"
                >
                    {showForm ? "Annuler" : "+ Ajouter un site"}
                </button>
            </div>

            {/* Formulaire */}
            {showForm && (
                <SiteForm setShowForm={setShowForm} siteToEdit={siteToEdit}
                    isEditing={!!siteToEdit} />
            )}

            {/* Liste des sites */}
            {sites.length === 0 ? (
                <p className="rounded-xl bg-white p-6 text-gray-500">
                    Aucun site trouvé.
                </p>
            ) : (
                <SitesCards
                    data={sites}
                    setSiteToEdit={setSiteToEdit}
                    setShowForm={setShowForm}
                />
            )}
        </div>
    );
}