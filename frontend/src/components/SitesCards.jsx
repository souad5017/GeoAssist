
export default function SitesCards({ data, setSiteToEdit, setShowForm }) {


    return (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {data.map((site) => (
                <div
                    key={site._id}
                    className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
                >
                    <div className="mb-4 flex items-center justify-between">
                        <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-medium text-orange-600">
                            Site
                        </span>
                        <span className="text-xs text-gray-400">
                            {site.secteur.libelle}
                        </span>
                    </div>

                    <h2 className="mb-2 text-lg font-semibold text-gray-800">
                        {site.nom}
                    </h2>

                    <p className="mb-4 text-sm text-gray-500">
                        📍 {site.adresse || "Adresse non renseignée"}
                    </p>

                    <div className="border-t pt-3 text-xs text-gray-400">
                        Latitude : {site.localisation.coordinates[1]}
                        <br />
                        Longitude : {site.localisation.coordinates[0]}
                    </div>
                    <button
                        onClick={() => {
                            setSiteToEdit(site);
                            setShowForm(true);
                        }}
                        className="mt-4 rounded-lg bg-orange-500 px-4 py-2 text-white hover:bg-orange-600"
                    >
                        Modifier
                    </button>
                </div>
            ))}
        </div>
    )
}

