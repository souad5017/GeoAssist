import Secteur from "../models/Secteur.js"
import Site from "../models/Site.js"

export const getSites = async (clientId) => {
    const sites = await Site.find({ client: clientId }).sort({ name: 1 })

    return sites
}


export const createSite = async (clientId, data) => {
    const secteur = await Secteur.findOne({
        _id: data.secteur,
        actif: true
    })

    if (!secteur) {
        throw new Error("secteur introuvable ou inactif");
    }
    const site = await Site.create({
        nom: data.nom,
        adresse: data.adresse,
        client: clientId,
        secteur: secteur._id,
        localisation: data.localisation
    })

    return site
}