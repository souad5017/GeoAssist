
import Intervention from "../models/Intervention.js";
import Secteur from "../models/Secteur.js";
import Site from "../models/Site.js";
import User from "../models/User.js";
import { BadRequestError, ConflictError, ForbiddenError, NotFoundError } from "../utils/errors.js";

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


export const getNearbyInterventions = async (technicienId, rayon) => {

    console.log(typeof (rayon) , rayon);

    if (!isFinite(rayon) || rayon < 0.1 || rayon > 50) {
        throw new BadRequestError("Le rayon doit être entre 0.1 et 50 km");
    }

    const technicien = await User.findById(technicienId)

    if (!technicien.disponible) {
        throw new BadRequestError("Vous devez être disponible");
    }

    if (!technicien.localisation || technicien.localisation.type !== "Point" ||
        !Array.isArray(technicien.localisation.coordinates) ||
        technicien.localisation.coordinates.length !== 2
    ) {
        throw new BadRequestError("Votre position est introuvable");
    }

    const missionActive = await Intervention.findOne({
        technicien: technicienId,
        statut: { $in: ["affectee", "en_cours"] }
    });

    if (missionActive) {
        throw new BadRequestError("Vous avez déjà une mission active");
    }

    const interventions = await Intervention.aggregate([
        {
            $geoNear: {
                near: technicien.localisation,
                key: "localisation",
                distanceField: "distanceMetres",
                maxDistance: rayon * 1000,
                spherical: true,
                query: {
                    statut: "a_prendre_en_charge"
                }
            }
        },
        {
            $sort: {
                distanceMetres: 1
            }
        },
        {
            $limit: 5
        },
        {
            $lookup: {
                from: "sites",
                localField: "site",
                foreignField: "_id",
                as: "site"
            }
        },
        {
            $unwind: "$site"
        },
        {
            $lookup: {
                from: "secteurs",
                localField: "secteur",
                foreignField: "_id",
                as: "secteur"
            }
        },
        {
            $unwind: "$secteur"
        },
        {
            $project: {
                _id: 1,
                titre: 1,
                nomSite: "$site.nom",
                secteur: "$secteur.libelle",
                distanceKm: {
                    $divide: ["$distanceMetres", 1000]
                }
            }
        }
    ]);

    return interventions;
};

export const getInterventionById = async (id, userId, role) => {

    const intervention = await Intervention.findById(id)
        .populate("site", "nom adresse")
        .populate("secteur", "code libelle")
        .populate("client", "nom email")
        .populate("technicien", "nom email");

    if (!intervention) {
        throw new NotFoundError("Intervention introuvable");
    }

    if (role === "client" && intervention.client._id.toString() !== userId) {
        throw new ForbiddenError();
    }

    if (role === "technicien" &&
        (!intervention.technicien ||
            intervention.technicien._id.toString() !== userId)) {
        throw new ForbiddenError();
    }

    return intervention;
};


export const takeIntervention = async (interventionId, technicienId, rayon) => {

        console.log("TAKE INTERVENTION:", typeof rayon, rayon);


    if (!isFinite(rayon) || rayon < 0.1 || rayon > 50) {
        throw new BadRequestError("Le rayon doit être entre 0.1 et 50 km");
    }
    const technicien = await User.findById(technicienId);

    if (!technicien.disponible) {
        throw new BadRequestError("Vous n'êtes pas disponible");
    }

    if (!technicien.localisation) {
        throw new BadRequestError("Position introuvable");
    }

    const missionActive = await Intervention.findOne({
        technicien: technicienId,
        statut: { $in: ["affectee", "en_cours"] }
    });

    if (missionActive) {
        throw new BadRequestError("Vous avez déjà une mission active");
    }

    const intervention = await Intervention.findById(interventionId);

    if (!intervention) {
        throw new NotFoundError("Intervention introuvable");
    }

    if (intervention.statut !== "a_prendre_en_charge") {
        throw new ConflictError("Cette intervention n'est plus disponible");
    }

    const proche = await Intervention.aggregate([
        {
            $geoNear: {
                near: technicien.localisation,
                key: "localisation",
                distanceField: "distanceMetres",
                maxDistance: rayon * 1000,
                spherical: true,
                query: {
                    _id: intervention._id,
                    statut: "a_prendre_en_charge"
                }
            }
        }
    ]);

    if (proche.length === 0) {
        throw new ConflictError(
            "Cette intervention est indisponible ou hors du rayon choisi"
        );
    }

    const updateIntervention = await Intervention.findOneAndUpdate(
        {
            _id: interventionId,
            statut: "a_prendre_en_charge",
            technicien: null
        },
        {
            $set: {
                statut: "affectee",
                technicien: technicienId,

            },
            $push: {
                historique: {
                    statut: "affectee",
                    acteur: technicienId
                }
            }
        },
        { new: true, runValidators: true }

    )
    if (!updateIntervention) {
        throw new ConflictError(
            "Cette intervention a déjà été prise en charge"
        );
    }

    return updateIntervention;
};


export const updateInterventionStatus = async (interventionId, technicienId, statut) => {

    if (!["en_cours", "terminee"].includes(statut)) {
        throw new BadRequestError("Statut invalide");
    }

    const intervention = await Intervention.findById(interventionId);

    if (!intervention) {
        throw new NotFoundError("Intervention introuvable");
    }

    if (intervention.technicien?.toString() !== technicienId) {
        throw new ForbiddenError(
            "Vous n'êtes pas le technicien affecté à cette intervention"
        );
    }

    if (
        (statut === "en_cours" && intervention.statut !== "affectee") ||
        (statut === "terminee" && intervention.statut !== "en_cours")
    ) {
        throw new ConflictError("Transition de statut invalide");
    }

    const update = {
        $set: {
            statut
        },
        $push: {
            historique: {
                statut,
                acteur: technicienId
            }
        }
    };

    if (statut === "terminee") {
        update.$set.dateCloture = new Date();
    }
    const interventionUpdated = await Intervention.findOneAndUpdate(
        {
            _id: interventionId,
            technicien: technicienId,
            statut: intervention.statut
        },
        update,
        {
            new: true,
            runValidators: true
        }
    );

    if (!interventionUpdated) {
        throw new ConflictError("L'intervention a été modifiée");
    }

    return interventionUpdated;
};
