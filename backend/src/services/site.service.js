import Secteur from "../models/Secteur.js"
import Site from "../models/Site.js"
import { NotFoundError } from "../utils/errors.js";

export const getSites = async (clientId) => {
    const sites = await Site.find({ client: clientId }).sort({ nom: 1 }).populate("secteur", "libelle");

    return sites
}


export const createSite = async (clientId, data) => {
    const secteur = await Secteur.findOne({
        _id: data.secteur,
        actif: true
    })

    if (!secteur) {
        throw new NotFoundError("secteur introuvable ou inactif");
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

export const updateSite = async (siteId, clientId, data) => {
    const site = await Site.findOne({
        _id: siteId,
        client: clientId
    });

    if (!site) {
        throw new NotFoundError("Site introuvable");
    }

    if (data.secteur !== undefined) {
        const secteur = await Secteur.findOne({
            _id: data.secteur,
            actif: true
        })

        if (!secteur) {
            throw new NotFoundError("secteur introuvable ou inactif");
        }
    }

    const updateSite = await Site.findByIdAndUpdate(
        siteId,
        { $set: data },
        { new: true, runValidators: true }

    )


    return updateSite;
};
