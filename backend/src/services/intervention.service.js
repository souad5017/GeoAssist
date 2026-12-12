
import Intervention from "../models/Intervention.js";
import Secteur from "../models/Secteur.js";
import Site from "../models/Site.js";
import { ForbiddenError } from "../utils/errors.js";

export const getInterventions = async (userId, role, filters = {}) => {
    const query = {};

    if (role === "client") {
        query.client = userId;
    } else if (role === "technicien") {
        query.technicien = userId;
    } else {
        throw new ForbiddenError("Access forbidden");
    }

    if (filters.statut) {
        query.statut = filters.statut;
    }

    if (filters.secteur) {
        query.secteur = filters.secteur;
    }

    const interventions = await Intervention.find(query)
        .populate("site", "nom adresse")
        .populate("secteur", "code libelle")
        .sort({ dateCreation: -1 });

    return interventions;
};


export const createIntervention = async (clientId, data) => {
    const site = await Site.findOne({
        _id: data.site,
        client: clientId
    });

    if (!site) {
        throw new NotFoundError("Site introuvable");
    }

    const secteur = await Secteur.findOne({
        _id: site.secteur,
        actif: true
    });

    if (!secteur) {
        throw new BadRequestError("Le secteur du site est inactif");
    }

    const intervention = await Intervention.create({
        titre: data.titre,
        description: data.description,
        client: clientId,
        site: site._id,
        secteur: secteur._id,
        localisation: site.localisation,
        statut: "a_prendre_en_charge",
        historique: [{
            statut: "a_prendre_en_charge",
            acteur: clientId
        }]
    });

    return intervention;
};

