
import mongoose from "mongoose";
import "dotenv/config";

import Site from "../src/models/Site.js";
import User from "../src/models/User.js";
import Secteur from "../src/models/Secteur.js";

const sites = [
    {
        nom: "Site Ain Diab",
        adresse: "Ain Diab, Casablanca",
        codeSecteur: "CASA",
        localisation: {
            type: "Point",
            coordinates: [-7.676, 33.589]
        }
    },
    {
        nom: "Site Maarif",
        adresse: "Maarif, Casablanca",
        codeSecteur: "CASA",
        localisation: {
            type: "Point",
            coordinates: [-7.632, 33.586]
        }
    },
    {
        nom: "Site Sidi Maarouf",
        adresse: "Sidi Maarouf, Casablanca",
        codeSecteur: "CASA",
        localisation: {
            type: "Point",
            coordinates: [-7.643, 33.531]
        }
    },
    {
        nom: "Site Agdal",
        adresse: "Agdal, Rabat",
        codeSecteur: "RABAT",
        localisation: {
            type: "Point",
            coordinates: [-6.8498, 33.990]
        }
    },
    {
        nom: "Site Hay Riad",
        adresse: "Hay Riad, Rabat",
        codeSecteur: "RABAT",
        localisation: {
            type: "Point",
            coordinates: [-6.872, 33.956]
        }
    },
    {
        nom: "Site Hassan",
        adresse: "Hassan, Rabat",
        codeSecteur: "RABAT",
        localisation: {
            type: "Point",
            coordinates: [-6.826, 34.018]
        }
    }
];

try {
    await mongoose.connect(process.env.MONGO_URI);

    const clients = await User.find({
        role: "client"
    }).sort({ email: 1 });

    if (clients.length === 0) {
        throw new Error("Aucun compte Client trouvé. Crée un compte Client avant le Seed.");
    }

    const secteurs = await Secteur.find({
        code: { $in: ["CASA", "RABAT"] },
        actif: true
    });

    const secteurMap = new Map(
        secteurs.map(secteur => [secteur.code, secteur])
    );

    if (!secteurMap.has("CASA") || !secteurMap.has("RABAT")) {
        throw new Error("Les secteurs actifs CASA et RABAT sont introuvables.");
    }

    for (let i = 0; i < sites.length; i++) {
        const site = sites[i];

        const client = clients[i % clients.length];
        const secteur = secteurMap.get(site.codeSecteur);

        await Site.updateOne(
            {
                nom: site.nom,
                client: client._id
            },
            {
                $setOnInsert: {
                    nom: site.nom,
                    adresse: site.adresse,
                    client: client._id,
                    secteur: secteur._id,
                    localisation: site.localisation
                }
            },
            {
                upsert: true
            }
        );
    }

    console.log("Seed Sites terminé !");
} catch (error) {
    console.error("Erreur Seed Sites :", error);
} finally {
    await mongoose.disconnect();
}
